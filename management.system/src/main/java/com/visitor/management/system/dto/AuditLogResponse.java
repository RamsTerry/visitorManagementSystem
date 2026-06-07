package com.visitor.management.system.dto;

import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuditLogResponse {
    private Long id;

    private String username;

    private String action;

    private String description;

    private LocalDateTime actionDate;
}
