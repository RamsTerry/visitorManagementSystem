package com.visitor.management.system.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.visitor.management.system.dto.CreateVisitorRequest;
import com.visitor.management.system.dto.VisitorResponse;
import com.visitor.management.system.entity.Visitor;
import com.visitor.management.system.repository.VisitorRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class VisitorServiceImpl implements VisitorService {

    private final VisitorRepository repository;

    @Override
    public VisitorResponse registerVisitor(
            CreateVisitorRequest request) {

        Visitor visitor = Visitor.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .company(request.getCompany())
                .idNumber(request.getIdNumber())
                .address(request.getAddress())
                .build();

        repository.save(visitor);

        return mapToResponse(visitor);
    }

    @Override
    public List<VisitorResponse> getAllVisitors() {

        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public VisitorResponse getVisitorById(Long id) {

        Visitor visitor =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Visitor not found"));

        return mapToResponse(visitor);
    }

    @Override
    public VisitorResponse updateVisitor(
            Long id,
            CreateVisitorRequest request) {

        Visitor visitor =
                repository.findById(id)
                        .orElseThrow();

        visitor.setFullName(request.getFullName());
        visitor.setEmail(request.getEmail());
        visitor.setPhoneNumber(request.getPhoneNumber());
        visitor.setCompany(request.getCompany());
        visitor.setIdNumber(request.getIdNumber());
        visitor.setAddress(request.getAddress());

        repository.save(visitor);

        return mapToResponse(visitor);
    }

    @Override
    public void deleteVisitor(Long id) {

        repository.deleteById(id);
    }

    private VisitorResponse mapToResponse(
            Visitor visitor) {

        return VisitorResponse.builder()
                .id(visitor.getId())
                .fullName(visitor.getFullName())
                .email(visitor.getEmail())
                .phoneNumber(visitor.getPhoneNumber())
                .company(visitor.getCompany())
                .idNumber(visitor.getIdNumber())
                .photoPath(visitor.getPhotoPath())
                .address(visitor.getAddress())
                .build();
    }
}
