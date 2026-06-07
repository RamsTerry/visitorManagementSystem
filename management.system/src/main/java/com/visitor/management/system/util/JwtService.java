package com.visitor.management.system.util;

import java.security.Key;
import java.util.Date;

import org.springframework.stereotype.Service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {
	private static final long JWT_EXPIRATION = 1000 * 60 * 120; // 1 hour
//	private final String SECRET ="RealRamsTerry83779AsakundwiViollahM96012025TerryRamsApplicationKey0799T03e54r0R3Locke=";
	private final String SECRET = "MyNewTokenGeAsakundwiViollahM96012025TerryRamsApplicationKey0799T03e54r0R3Locke=";
    private Key getKey() {
        return Keys.hmacShaKeyFor(
                SECRET.getBytes());
    }

    public String generateToken(
            String username) {

        return Jwts.builder()
                .subject(username)
                .issuedAt(new Date())
                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + JWT_EXPIRATION))
                .signWith(getKey())
                .compact();
    }

    public String extractUsername(
            String token) {

        return Jwts.parser()
                .verifyWith((javax.crypto.SecretKey)getKey())
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
    }
}
