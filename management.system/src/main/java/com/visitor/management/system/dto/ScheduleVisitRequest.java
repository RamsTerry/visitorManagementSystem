package com.visitor.management.system.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class ScheduleVisitRequest {
    private Long visitorId;

    private String hostName;

    private String hostEmail;

    private String purpose;

    private LocalDate visitDate;
}
