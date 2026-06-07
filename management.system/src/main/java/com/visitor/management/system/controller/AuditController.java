package com.visitor.management.system.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.visitor.management.system.dto.AuditLogResponse;
import com.visitor.management.system.service.AuditService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/admin/audit")
@RequiredArgsConstructor
public class AuditController {
    private final AuditService auditService;

    @GetMapping
    public ResponseEntity<List<AuditLogResponse>>
    getLogs() {

        return ResponseEntity.ok(
        		auditService.getLogs());
    }
}
