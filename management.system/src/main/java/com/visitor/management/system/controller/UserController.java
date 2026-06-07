package com.visitor.management.system.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.visitor.management.system.dto.CreateUserRequest;
import com.visitor.management.system.dto.UserResponse;
import com.visitor.management.system.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/admin/users")
@RequiredArgsConstructor
public class UserController {
	private final UserService service;

    @PostMapping
    public ResponseEntity<UserResponse>
    createUser(
            @RequestBody
            CreateUserRequest request) {

        return ResponseEntity.ok(
                service.createUser(request));
    }

    @GetMapping
    public ResponseEntity<List<UserResponse>>
    getAllUsers() {

        return ResponseEntity.ok(
                service.getAllUsers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse>
    getUserById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.getUserById(id));
    }

    @PutMapping("/{id}/activate")
    public ResponseEntity<UserResponse>
    activateUser(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.activateUser(id));
    }

    @PutMapping("/{id}/deactivate")
    public ResponseEntity<UserResponse>
    deactivateUser(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.deactivateUser(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void>
    deleteUser(
            @PathVariable Long id) {

        service.deleteUser(id);

        return ResponseEntity.noContent()
                .build();
    }
}
