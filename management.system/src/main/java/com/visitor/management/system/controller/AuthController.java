package com.visitor.management.system.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.visitor.management.system.dto.LoginRequest;
import com.visitor.management.system.dto.LoginResponse;
import com.visitor.management.system.service.AuthService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
	private final AuthService service;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse>
    login(
            @RequestBody
            LoginRequest request){

        return ResponseEntity.ok(
                service.login(request));
    }
}
