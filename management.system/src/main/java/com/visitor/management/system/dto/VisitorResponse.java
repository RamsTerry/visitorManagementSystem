package com.visitor.management.system.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class VisitorResponse {
	private Long id;

    private String fullName;

    private String email;

    private String phoneNumber;

    private String company;

    private String idNumber;

    private String photoPath;

    private String address;
}
