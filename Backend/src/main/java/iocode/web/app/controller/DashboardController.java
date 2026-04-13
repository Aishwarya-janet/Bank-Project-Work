package iocode.web.app.controller;

import iocode.web.app.entity.User;
import iocode.web.app.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public ResponseEntity<?> getDashboard(Authentication authentication) {
        var user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(dashboardService.getDashboard(user));
    }
}