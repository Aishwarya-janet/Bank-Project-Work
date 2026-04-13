package iocode.web.app.service;

import iocode.web.app.entity.*;
import iocode.web.app.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;

    // ✅ Account transaction
    public Transaction createAccountTransaction(double amount, Type type, double fee, User user, Account account) {

        Transaction transaction = Transaction.builder()
                .amount(amount)
                .type(type)
                .fee(fee)
                .owner(user)
                .account(account)
                .build();

        return transactionRepository.save(transaction);
    }

    // ✅ Card transaction
    public Transaction createCardTransaction(double amount, Type type, double fee, User user, Card card) {

        Transaction transaction = Transaction.builder()
                .amount(amount)
                .type(type)
                .fee(fee)
                .owner(user)
                .card(card)
                .build();

        return transactionRepository.save(transaction);
    }

    // ✅ Get user transactions
    public List<Transaction> getUserTransactions(String uid) {
        return transactionRepository.findAllByOwnerUidOrderByCreatedAtDesc(uid);
    }
}