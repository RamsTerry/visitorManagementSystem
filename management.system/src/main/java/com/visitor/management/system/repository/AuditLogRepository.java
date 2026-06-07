package com.visitor.management.system.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.visitor.management.system.entity.AuditLog;

public interface AuditLogRepository extends JpaRepository<AuditLog,Long> {

}
