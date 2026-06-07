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

import com.visitor.management.system.dto.CreateVisitorRequest;
import com.visitor.management.system.dto.VisitorResponse;
import com.visitor.management.system.service.VisitorService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/reception/visitors")
@RequiredArgsConstructor
public class VisitorController {
	private final VisitorService service;

    @PostMapping
    public ResponseEntity<VisitorResponse>
    registerVisitor(
            @RequestBody
            CreateVisitorRequest request) {

        return ResponseEntity.ok(
                service.registerVisitor(request));
    }

    @GetMapping
    public ResponseEntity<List<VisitorResponse>>
    getAllVisitors() {

        return ResponseEntity.ok(
                service.getAllVisitors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<VisitorResponse>
    getVisitorById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.getVisitorById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<VisitorResponse>
    updateVisitor(
            @PathVariable Long id,
            @RequestBody CreateVisitorRequest request) {

        return ResponseEntity.ok(
                service.updateVisitor(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void>
    deleteVisitor(
            @PathVariable Long id) {

        service.deleteVisitor(id);

        return ResponseEntity.noContent()
                .build();
    }
}
