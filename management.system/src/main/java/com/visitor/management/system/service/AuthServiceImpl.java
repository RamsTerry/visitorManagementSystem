package com.visitor.management.system.service;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

import com.visitor.management.system.dto.LoginRequest;
import com.visitor.management.system.dto.LoginResponse;
import com.visitor.management.system.util.JwtService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authManager;
    private final JwtService jwtService;

    public LoginResponse login(
            LoginRequest request) {

        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()));

        String token =
                jwtService.generateToken(
                        request.getEmail());

        return new LoginResponse(token);
    }
}
