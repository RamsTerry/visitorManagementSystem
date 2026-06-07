package com.visitor.management.system.service;

import java.util.List;

import com.visitor.management.system.dto.CreateUserRequest;
import com.visitor.management.system.dto.UserResponse;

public interface UserService {
    UserResponse createUser(
            CreateUserRequest request);

    List<UserResponse> getAllUsers();

    UserResponse getUserById(Long id);

    UserResponse activateUser(Long id);

    UserResponse deactivateUser(Long id);

    void deleteUser(Long id);
}
