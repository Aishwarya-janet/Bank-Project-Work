package iocode.web.app.controller;

import iocode.web.app.dto.CardDto;
import iocode.web.app.entity.Card;
import iocode.web.app.entity.User;
import iocode.web.app.service.CardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/card")
@RequiredArgsConstructor
public class CardController {

    private final CardService cardService;

    // ✅ CREATE CARD
    @PostMapping("/create")
    public ResponseEntity<?> createCard(
            @RequestBody CardDto dto,
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(cardService.createCard(dto, user));
    }

    // 🔥 FIXED → RETURN SINGLE CARD
    @GetMapping
    public ResponseEntity<?> getUserCard(@AuthenticationPrincipal User user) {

        List<Card> cards = cardService.getUserCards(user);

        if (cards.isEmpty()) {
            return ResponseEntity.ok(null);
        }

        return ResponseEntity.ok(cards.get(0)); // ✅ FIX
    }

    // ✅ GET SINGLE CARD
    @GetMapping("/{cardNumber}")
    public ResponseEntity<?> getCard(@PathVariable String cardNumber) {
        return ResponseEntity.ok(cardService.getCard(cardNumber));
    }

    // 💸 DEBIT
    @PostMapping("/debit")
    public ResponseEntity<?> debit(@RequestBody CardDto dto) {
        return ResponseEntity.ok(cardService.debit(dto));
    }

    // 💰 CREDIT
    @PostMapping("/credit")
    public ResponseEntity<?> credit(@RequestBody CardDto dto) {
        return ResponseEntity.ok(cardService.credit(dto));
    }

    // 🔐 CHANGE PIN
    @PutMapping("/change-pin")
    public ResponseEntity<?> changePin(@RequestBody CardDto dto) {
        return ResponseEntity.ok(cardService.changePin(dto));
    }

    // 🔒 BLOCK CARD
    @PutMapping("/block/{cardNumber}")
    public ResponseEntity<?> block(@PathVariable String cardNumber) {
        return ResponseEntity.ok(cardService.blockCard(cardNumber));
    }
}