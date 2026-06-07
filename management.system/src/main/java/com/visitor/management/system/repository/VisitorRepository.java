package com.visitor.management.system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.visitor.management.system.entity.Visitor;

public interface VisitorRepository extends JpaRepository<Visitor, Long> {

    List<Visitor> findByFullNameContainingIgnoreCase(
            String fullName);

    List<Visitor> findByPhoneNumber(
            String phoneNumber);
    
    long count();
}
