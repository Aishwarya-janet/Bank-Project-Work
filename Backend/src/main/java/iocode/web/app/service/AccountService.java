package iocode.web.app.service;

import iocode.web.app.dto.AccountDto;
import iocode.web.app.dto.ConvertDto;
import iocode.web.app.dto.TransferDto;
import iocode.web.app.entity.Account;
import iocode.web.app.entity.Transaction;
import iocode.web.app.entity.User;
import iocode.web.app.repository.AccountRepository;
import iocode.web.app.service.helper.AccountHelper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional
public class AccountService {

    private final AccountRepository accountRepository;
    private final AccountHelper accountHelper;
    private final ExchangeRateService exchangeRateService;

    // ✅ FIXED
    public Account createAccount(AccountDto accountDto, User user) {
        return accountHelper.createAccount(accountDto, user);
    }

    public List<Account> getUserAccounts(String uid) {
        return accountRepository.findAllByOwnerUid(uid);
    }

    // ✅ FIXED (no throws + validation added)
    public Transaction transferFunds(TransferDto transferDto, User user) {

        var senderAccount = accountRepository
                .findByCodeAndOwnerUid(transferDto.getCode(), user.getUid())
                .orElseThrow(() -> new IllegalArgumentException("Sender account not found"));

        var receiverAccount = accountRepository
                .findByAccountNumber(transferDto.getRecipientAccountNumber())
                .orElseThrow(() -> new IllegalArgumentException("Receiver account not found"));

        // ✅ IMPORTANT VALIDATION
        accountHelper.validateAmount(transferDto.getAmount());

        return accountHelper.performTransfer(
                senderAccount,
                receiverAccount,
                transferDto.getAmount(),
                user
        );
    }

    public Map<String, Double> getExchangeRate() {
        return exchangeRateService.getRates();
    }

    // ✅ FIXED
    public Transaction convertCurrency(ConvertDto convertDto, User user) {
        return accountHelper.convertCurrency(convertDto, user);
    }

    public Account findAccount(String code, long accountNumber) {
        return accountRepository
                .findByCodeAndAccountNumber(code, accountNumber)
                .orElseThrow(() -> new IllegalArgumentException("Account not found"));
    }
}