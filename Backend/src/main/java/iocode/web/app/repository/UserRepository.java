package iocode.web.app.repository;

import iocode.web.app.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, String> {


    Optional<User> findByUsernameIgnoreCase(String username);
}