package com.visitor.management.system.dto;

import java.time.LocalDate;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class VisitResponse {
	private Long id;

    private Long visitorId;

    private String visitorName;

    private String hostName;

    private String hostEmail;

    private String purpose;

    private LocalDate visitDate;

    private String status;
    
    private String qrCodePath;
}
