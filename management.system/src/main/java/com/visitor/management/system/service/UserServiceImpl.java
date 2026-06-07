package com.visitor.management.system.service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.visitor.management.system.constant.AuditAction;
import com.visitor.management.system.dto.CreateUserRequest;
import com.visitor.management.system.dto.UserResponse;
import com.visitor.management.system.entity.Role;
import com.visitor.management.system.entity.User;
import com.visitor.management.system.repository.RoleRepository;
import com.visitor.management.system.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
	
    private final UserRepository userRepository;

    private final RoleRepository roleRepository;

    private final PasswordEncoder passwordEncoder;
    
    private final AuditService auditService;

	@Override
	public UserResponse createUser(CreateUserRequest request) {
		if(userRepository.existsByEmail(
                request.getEmail())) {

            throw new RuntimeException(
                    "Email already exists");
        }

        Set<Role> roles =
                request.getRoles()
                        .stream()
                        .map(roleName ->
                                roleRepository
                                        .findByName(roleName)
                                        .orElseThrow(() ->
                                                new RuntimeException(
                                                        "Role not found")))
                        .collect(Collectors.toSet());

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(
                        request.getPassword()))
                .enabled(true)
                .roles(roles)
                .build();

        userRepository.save(user);
        
        auditService.log(
                AuditAction.USER_CREATED.toString(),
                user.getEmail(),
                user.getFirstName());

        return mapToResponse(user);
	}

	@Override
	public List<UserResponse> getAllUsers() {
		 return userRepository.findAll()
	                .stream()
	                .map(this::mapToResponse)
	                .toList();
	}

	@Override
	public UserResponse getUserById(Long id) {
		 User user =userRepository.findById(id)
	                        .orElseThrow(() ->
	                                new RuntimeException(
	                                        "User not found"));

	        return mapToResponse(user);
	}

	@Override
	public UserResponse activateUser(Long id) {
		User user =userRepository.findById(id)
                        .orElseThrow();

        user.setEnabled(true);

        userRepository.save(user);

        return mapToResponse(user);
	}

	@Override
	public UserResponse deactivateUser(Long id) {
		User user =userRepository.findById(id)
                        .orElseThrow();

        user.setEnabled(false);

        userRepository.save(user);

        return mapToResponse(user);
	}

	@Override
	public void deleteUser(Long id) {
		  userRepository.deleteById(id);		
	}
	
	 private UserResponse mapToResponse(
	            User user) {

	        return UserResponse.builder()
	                .id(user.getId())
	                .firstName(user.getFirstName())
	                .lastName(user.getLastName())
	                .email(user.getEmail())
	                .enabled(user.isEnabled())
	                .roles(
	                        user.getRoles()
	                                .stream()
	                                .map(Role::getName)
	                                .collect(Collectors.toSet()))
	                .build();
	    }

}
