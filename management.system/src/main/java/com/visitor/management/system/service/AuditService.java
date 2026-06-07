package com.visitor.management.system.service;

import java.util.List;

import com.visitor.management.system.dto.AuditLogResponse;

public interface AuditService {
    void log(String action, String username,String details);
    
    List<AuditLogResponse> getLogs();
}
