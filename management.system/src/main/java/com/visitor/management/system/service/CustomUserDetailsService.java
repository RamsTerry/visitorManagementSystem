package com.visitor.management.system.service;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.visitor.management.system.entity.User;
import com.visitor.management.system.repository.UserRepository;

import java.util.Collection;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {
	 private final UserRepository repository;

	@Override
	public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
		User user =repository.findByEmail(email).orElseThrow(() ->new UsernameNotFoundException("User not found"));

		Collection<SimpleGrantedAuthority> authorities =
		        user.getRoles()
		                .stream()
		                .map(role -> new SimpleGrantedAuthority(role.getName()))
		                .toList();

		return org.springframework.security.core.userdetails.User
		        .builder()
		        .username(user.getEmail())
		        .password(user.getPassword())
		        .authorities(authorities)
		        .build();
	}
}
