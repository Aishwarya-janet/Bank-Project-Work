package iocode.web.app.service;

import iocode.web.app.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final AccountService accountService;
    private final TransactionService transactionService;

    public Map<String, Object> getDashboard(User user) {

        Map<String, Object> data = new HashMap<>();

        // Accounts
        var accounts = accountService.getUserAccounts(user.getUid());

        // Total balance
        double totalBalance = accounts.stream()
                .mapToDouble(acc -> acc.getBalance())
                .sum();

        // Card balance
        double cardBalance = user.getCard() != null ? user.getCard().getBalance() : 0;

        // Transactions
        var transactions = transactionService.getUserTransactions(user.getUid());

        data.put("totalBalance", totalBalance);
        data.put("cardBalance", cardBalance);
        data.put("accounts", accounts);
        data.put("transactions", transactions);

        return data;
    }
}