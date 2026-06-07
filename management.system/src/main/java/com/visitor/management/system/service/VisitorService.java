package com.visitor.management.system.service;

import java.util.List;

import com.visitor.management.system.dto.CreateVisitorRequest;
import com.visitor.management.system.dto.VisitorResponse;

public interface VisitorService {
    VisitorResponse registerVisitor(
            CreateVisitorRequest request);

    List<VisitorResponse> getAllVisitors();

    VisitorResponse getVisitorById(Long id);

    VisitorResponse updateVisitor(
            Long id,
            CreateVisitorRequest request);

    void deleteVisitor(Long id);
}
