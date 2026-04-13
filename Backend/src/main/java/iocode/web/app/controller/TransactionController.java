package iocode.web.app.controller;

import iocode.web.app.entity.Transaction;
import iocode.web.app.entity.User;
import iocode.web.app.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @GetMapping
    public ResponseEntity<List<Transaction>> getUserTransactions(Authentication authentication) {

        var user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(transactionService.getUserTransactions(user.getUid()));
    }
}