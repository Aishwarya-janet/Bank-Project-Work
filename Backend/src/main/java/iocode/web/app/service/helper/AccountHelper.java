package iocode.web.app.service.helper;

import iocode.web.app.dto.AccountDto;
import iocode.web.app.dto.ConvertDto;
import iocode.web.app.entity.*;
import iocode.web.app.repository.AccountRepository;
import iocode.web.app.service.ExchangeRateService;
import iocode.web.app.service.TransactionService;
import iocode.web.app.util.RandomUtil;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Component
@RequiredArgsConstructor
@Getter
public class AccountHelper {

    private final AccountRepository accountRepository;
    private final TransactionService transactionService;
    private final ExchangeRateService exchangeRateService;
    private final Logger logger = LoggerFactory.getLogger(AccountHelper.class);

    private final Map<String, String> CURRENCIES = Map.of(
            "USD", "United States Dollar",
            "EUR", "Euro",
            "GBP", "British Pound",
            "JPY", "Japanese Yen",
            "NGN", "Nigerian Naira",
            "INR", "Indian Rupee"
    );

    // ✅ FIXED
    public Account createAccount(AccountDto accountDto, User user) {

        if (accountRepository.existsByCodeAndOwnerUid(accountDto.getCode(), user.getUid())) {
            throw new IllegalArgumentException("Account already exists");
        }

        long accountNumber;
        do {
            accountNumber = new RandomUtil().generateRandom(10);
        } while (accountRepository.existsByAccountNumber(accountNumber));

        return accountRepository.save(Account.builder()
                .accountNumber(accountNumber)
                .accountName(user.getFirstname() + " " + user.getLastname())
                .balance(1000)
                .owner(user)
                .code(accountDto.getCode())
                .symbol(accountDto.getSymbol())
                .label(CURRENCIES.get(accountDto.getCode()))
                .build());
    }

    public Transaction performTransfer(Account senderAccount, Account receiverAccount, double amount, User user) {

        validateAmount(amount); // ✅ ADDED (VERY IMPORTANT)

        validateSufficientFunds(senderAccount, amount * 1.01);

        senderAccount.setBalance(senderAccount.getBalance() - amount * 1.01);
        receiverAccount.setBalance(receiverAccount.getBalance() + amount);

        accountRepository.saveAll(List.of(senderAccount, receiverAccount));

        transactionService.createAccountTransaction(amount, Type.WITHDRAW, amount * 0.01, user, senderAccount);

        return transactionService.createAccountTransaction(amount, Type.DEPOSIT, 0.00, receiverAccount.getOwner(), receiverAccount);
    }

    // ✅ FIXED
    public void validateSufficientFunds(Account account, double amount) {
        if (account.getBalance() < amount) {
            throw new IllegalArgumentException("Insufficient funds");
        }
    }

    // ✅ FIXED
    public void validateAmount(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Invalid amount");
        }
    }

    // ✅ FIXED
    public void validateDifferentCurrencyType(ConvertDto convertDto) {
        if (convertDto.getToCurrency().equals(convertDto.getFromCurrency())) {
            throw new IllegalArgumentException("Same currency not allowed");
        }
    }

    public void validateAccountOwnership(ConvertDto convertDto, String uid) {
        accountRepository.findByCodeAndOwnerUid(convertDto.getFromCurrency(), uid).orElseThrow();
        accountRepository.findByCodeAndOwnerUid(convertDto.getToCurrency(), uid).orElseThrow();
    }

    public void validateConversion(ConvertDto convertDto, String uid) {
        validateDifferentCurrencyType(convertDto);
        validateAccountOwnership(convertDto, uid);
        validateAmount(convertDto.getAmount());
        validateSufficientFunds(
                accountRepository.findByCodeAndOwnerUid(convertDto.getFromCurrency(), uid).orElseThrow(),
                convertDto.getAmount()
        );
    }

    // ✅ FIXED
    public Transaction convertCurrency(ConvertDto convertDto, User user) {

        validateConversion(convertDto, user.getUid());

        var rates = exchangeRateService.getRates();

        double sendingRate = rates.get(convertDto.getFromCurrency());
        double receivingRate = rates.get(convertDto.getToCurrency());

        double computedAmount = (receivingRate / sendingRate) * convertDto.getAmount();

        Account from = accountRepository.findByCodeAndOwnerUid(convertDto.getFromCurrency(), user.getUid()).orElseThrow();
        Account to = accountRepository.findByCodeAndOwnerUid(convertDto.getToCurrency(), user.getUid()).orElseThrow();

        from.setBalance(from.getBalance() - convertDto.getAmount() * 1.01);
        to.setBalance(to.getBalance() + computedAmount);

        accountRepository.saveAll(List.of(from, to));

        transactionService.createAccountTransaction(convertDto.getAmount(), Type.CONVERSION, convertDto.getAmount() * 0.01, user, from);

        return transactionService.createAccountTransaction(computedAmount, Type.DEPOSIT, 0.00, user, to);
    }

    public boolean existsByCodeAndOwnerUid(String code, String uid) {
        return accountRepository.existsByCodeAndOwnerUid(code, uid);
    }

    public Optional<Account> findByCodeAndOwnerUid(String code, String uid) {
        return accountRepository.findByCodeAndOwnerUid(code, uid);
    }

    public Account save(Account account) {
        return accountRepository.save(account);
    }
}