package com.visitor.management.system.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.visitor.management.system.dto.VisitResponse;
import com.visitor.management.system.service.VisitService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/host")
@RequiredArgsConstructor
public class HostApprovalController {
    private final VisitService service;

    @PutMapping("/{id}/approve")
    public ResponseEntity<VisitResponse>
    approveVisit(
            @PathVariable Long id){

        return ResponseEntity.ok(
                service.approveVisit(id));
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<VisitResponse>
    rejectVisit(
            @PathVariable Long id){

        return ResponseEntity.ok(
                service.rejectVisit(id));
    }
    
    @GetMapping("/pending-visits")
    public ResponseEntity<List<VisitResponse>>
    getPendingVisits() {

        return ResponseEntity.ok(
        		service.getPendingVisits());
    }
}
