package com.visitor.management.system.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.visitor.management.system.constant.VisitStatus;
import com.visitor.management.system.entity.Visit;

public interface VisitRepository extends JpaRepository<Visit, Long> {

    List<Visit> findByStatus(
            VisitStatus status);

    List<Visit> findByHostEmail(
            String hostEmail);
    
    Optional<Visit> findByQrToken(String qrToken);
    
    List<Visit> findByVisitorId(
            Long visitorId);
    
    long countByStatus(VisitStatus status);
}
