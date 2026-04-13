package iocode.web.app.repository;

import iocode.web.app.entity.Card;
import iocode.web.app.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CardRepository extends JpaRepository<Card, String> {

    Optional<Card> findByCardNumber(String cardNumber);

    // ✅ NEW (Get all cards of user)
    List<Card> findByOwner(User user);
}