package com.visitor.management.system.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.visitor.management.system.dto.ScheduleVisitRequest;
import com.visitor.management.system.dto.VisitResponse;
import com.visitor.management.system.service.VisitService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/reception/visits")
@RequiredArgsConstructor
public class VisitController {
	private final VisitService service;

    @PostMapping
    public ResponseEntity<VisitResponse>
    scheduleVisit(
            @RequestBody
            ScheduleVisitRequest request){

        return ResponseEntity.ok(
                service.scheduleVisit(request));
    }

    @GetMapping
    public ResponseEntity<List<VisitResponse>>
    getAllVisits(){

        return ResponseEntity.ok(
                service.getAllVisits());
    }
    
    @GetMapping(
            "/visitor/{visitorId}/history")
    public ResponseEntity<
            List<VisitResponse>>
    getHistory(
            @PathVariable
            Long visitorId) {

        return ResponseEntity.ok(
                service
                        .getVisitorHistory(
                                visitorId));
    }
    
    @GetMapping("/approved-visits")
    public ResponseEntity<List<VisitResponse>>
    getApprovedVisits() {

        return ResponseEntity.ok(
        		service.getApprovedVisits());
    }
}
