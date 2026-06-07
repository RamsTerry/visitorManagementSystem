package com.visitor.management.system.dto;

import java.util.Set;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserResponse {
    private Long id;

    private String firstName;

    private String lastName;

    private String email;

    private boolean enabled;

    private Set<String> roles;
}
