package iocode.web.app.service;

import iocode.web.app.dto.CardDto;
import iocode.web.app.entity.Account;
import iocode.web.app.entity.Card;
import iocode.web.app.entity.User;
import iocode.web.app.repository.AccountRepository;
import iocode.web.app.repository.CardRepository;
import iocode.web.app.util.RandomUtil;

import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CardService {

    private final CardRepository cardRepository;
    private final AccountRepository accountRepository;
    private final PasswordEncoder passwordEncoder;

    // ✅ CREATE CARD (FIXED)
    public Card createCard(CardDto dto, User user) {

        Account account = accountRepository
                .findByAccountNumber(dto.getAccountNumber())
                .orElseThrow(() -> new RuntimeException("Account not found"));

        Card card = Card.builder()
                .cardNumber(String.valueOf(RandomUtil.generateCardNumber()))
                .cardHolder(user.getFirstname())
                .balance(account.getBalance())
                .pin(passwordEncoder.encode(dto.getPin()))
                .status("ACTIVE")

                // 🔥 FIXED FIELDS
                .cvv(generateCVV())
                .expiryDate(generateExpiry())

                .owner(user)
                .build();

        return cardRepository.save(card);
    }

    // ✅ GET SINGLE CARD
    public Card getCard(String cardNumber) {
        return cardRepository.findByCardNumber(cardNumber)
                .orElseThrow(() -> new RuntimeException("Card not found"));
    }

    // ✅ GET USER CARDS
    public List<Card> getUserCards(User user) {
        return cardRepository.findByOwner(user);
    }

    // 💸 DEBIT
    public String debit(CardDto dto) {

        Card card = cardRepository.findByCardNumber(dto.getCardNumber())
                .orElseThrow(() -> new RuntimeException("Card not found"));

        if (card.isLocked()) {
            throw new RuntimeException("Card is locked");
        }

        if (!passwordEncoder.matches(dto.getPin(), card.getPin())) {
            card.setFailedAttempts(card.getFailedAttempts() + 1);

            if (card.getFailedAttempts() >= 3) {
                card.setLocked(true);
                card.setStatus("BLOCKED");
            }

            cardRepository.save(card);
            throw new RuntimeException("Invalid PIN");
        }

        if (card.getBalance() < dto.getAmount()) {
            throw new RuntimeException("Insufficient balance");
        }

        card.setFailedAttempts(0);
        card.setBalance(card.getBalance() - dto.getAmount());

        cardRepository.save(card);

        return "Payment successful";
    }

    // 💰 CREDIT
    public String credit(CardDto dto) {

        Card card = cardRepository.findByCardNumber(dto.getCardNumber())
                .orElseThrow(() -> new RuntimeException("Card not found"));

        card.setBalance(card.getBalance() + dto.getAmount());
        cardRepository.save(card);

        return "Amount credited";
    }

    // 🔐 CHANGE PIN
    public String changePin(CardDto dto) {

        Card card = cardRepository.findByCardNumber(dto.getCardNumber())
                .orElseThrow(() -> new RuntimeException("Card not found"));

        card.setPin(passwordEncoder.encode(dto.getPin()));
        cardRepository.save(card);

        return "PIN updated";
    }

    // 🔒 BLOCK CARD
    public String blockCard(String cardNumber) {

        Card card = cardRepository.findByCardNumber(cardNumber)
                .orElseThrow(() -> new RuntimeException("Card not found"));

        card.setLocked(true);
        card.setStatus("BLOCKED");
        cardRepository.save(card);

        return "Card blocked";
    }

    // 🔥 GENERATORS
    private String generateCVV() {
        return String.valueOf(100 + (int)(Math.random() * 900));
    }

    private String generateExpiry() {
        int month = 1 + (int)(Math.random() * 12);
        int year = 26 + (int)(Math.random() * 5);
        return String.format("%02d/%02d", month, year);
    }
}