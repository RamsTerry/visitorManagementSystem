package com.visitor.management.system.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.visitor.management.system.entity.Role;

public interface RoleRepository  extends JpaRepository<Role, Long> {

    Optional<Role> findByName(String name);
}
