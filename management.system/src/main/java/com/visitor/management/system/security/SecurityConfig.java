package com.visitor.management.system.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import lombok.RequiredArgsConstructor;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {
	 private final JwtAuthenticationFilter jwtFilter;

	    @Bean
	    PasswordEncoder passwordEncoder() {
	        return new BCryptPasswordEncoder();
	    }

	    @Bean
	    AuthenticationManager authenticationManager(
	            AuthenticationConfiguration config)
	            throws Exception {

	        return config.getAuthenticationManager();
	    }

	    @Bean
	    SecurityFilterChain filterChain(
	            HttpSecurity http)
	            throws Exception {

	        http.csrf(csrf -> csrf.disable());

	        http.sessionManagement(session ->
	                session.sessionCreationPolicy(
	                        SessionCreationPolicy.STATELESS));

	        http.authorizeHttpRequests(auth -> auth

	                .requestMatchers("/auth/**")
	                .permitAll()

	                .requestMatchers("/admin/**")
	                .hasRole("ADMIN")

	                .requestMatchers("/security/**")
	                .hasAnyRole("ADMIN", "SECURITY")

	                .requestMatchers("/reception/**")
	                .hasAnyRole("ADMIN", "RECEPTIONIST")

	                .anyRequest()
	                .authenticated());

	        http.addFilterBefore(
	                jwtFilter,
	                UsernamePasswordAuthenticationFilter.class);

	        return http.build();
	    }
}
