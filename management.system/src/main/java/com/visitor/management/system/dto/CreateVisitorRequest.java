package com.visitor.management.system.dto;

import lombok.Data;

@Data
public class CreateVisitorRequest {
    private String fullName;

    private String email;

    private String phoneNumber;

    private String company;

    private String idNumber;

    private String address;
}
