package com.visitor.management.system.dto;

import java.util.Set;

import lombok.Data;

@Data
public class CreateUserRequest {
    private String firstName;

    private String lastName;

    private String email;

    private String password;

    private Set<String> roles;
}
