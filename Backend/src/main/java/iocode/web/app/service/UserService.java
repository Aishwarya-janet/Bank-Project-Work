package iocode.web.app.service;

import iocode.web.app.dto.UserDto;
import iocode.web.app.entity.User;
import iocode.web.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    // ✅ REGISTER
    public User registerUser(UserDto userDto) {
        User user = mapToUser(userDto);
        return userRepository.save(user);
    }

    // ✅ LOGIN
    public Map<String, Object> authenticateUser(UserDto userDto) {

        // authenticate username + password
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        userDto.getUsername(),
                        userDto.getPassword()
                )
        );

        // fetch user from DB
        User user = userRepository
                .findByUsernameIgnoreCase(userDto.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        // generate JWT
        String token = "Bearer " + jwtService.generateToken(user.getUsername());

        // ✅ SAFE RESPONSE (no full user exposure)
        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("username", user.getUsername());
        response.put("roles", user.getRoles());

        return response;
    }
    public User getUserByUsername(String username) {
        return userRepository.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public User updateUser(String username, UserDto dto) {

        User user = userRepository.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFirstname(dto.getFirstname());
        user.setLastname(dto.getLastname());
        user.setTel(dto.getTel());
        user.setGender(dto.getGender());

        return userRepository.save(user);
    }
    public void deleteUser(String username) {

        User user = userRepository.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        userRepository.delete(user);
    }
    // ✅ MAPPING
    private User mapToUser(UserDto dto) {
        return User.builder()
                .firstname(dto.getFirstname())
                .lastname(dto.getLastname())
                .username(dto.getUsername())
                .password(passwordEncoder.encode(dto.getPassword()))
                .dob(dto.getDob())
                .tel(dto.getTel())
                .gender(dto.getGender())
                .roles(List.of("ROLE_USER"))
                .tag("io_" + dto.getUsername())
                .build();
    }
}