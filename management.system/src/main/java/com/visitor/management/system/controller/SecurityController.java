package com.visitor.management.system.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.visitor.management.system.dto.QRCheckInRequest;
import com.visitor.management.system.dto.VisitResponse;
import com.visitor.management.system.service.VisitService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/security")
@RequiredArgsConstructor	
public class SecurityController {
	private final VisitService visitService;

	@PostMapping("/check-in")
	public ResponseEntity<VisitResponse>
	checkIn(
	        @RequestBody
	        QRCheckInRequest request) {

	    return ResponseEntity.ok(
	            visitService.checkIn(
	                    request.getQrToken()));
	}

	 @PostMapping("/check-out")
	    public ResponseEntity<VisitResponse>
	    checkOut(
	            @RequestBody
	            QRCheckInRequest request) {

	        return ResponseEntity.ok(
	                visitService.checkOut(
	                        request.getQrToken()));
	    }
}
