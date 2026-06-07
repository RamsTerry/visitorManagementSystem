package com.visitor.management.system.service;

import org.springframework.stereotype.Service;

import com.visitor.management.system.constant.VisitStatus;
import com.visitor.management.system.dto.DashboardResponse;
import com.visitor.management.system.repository.UserRepository;
import com.visitor.management.system.repository.VisitRepository;
import com.visitor.management.system.repository.VisitorRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final VisitorRepository visitorRepository;
    private final VisitRepository visitRepository;
    private final UserRepository userRepository;

    @Override
    public DashboardResponse getDashboard() {

        return DashboardResponse.builder()

                .totalVisitors(
                        visitorRepository.count())

                .totalVisits(
                        visitRepository.count())

                .pendingVisits(
                        visitRepository.countByStatus(
                                VisitStatus.PENDING))

                .approvedVisits(
                        visitRepository.countByStatus(
                                VisitStatus.APPROVED))

                .checkedInVisitors(
                        visitRepository.countByStatus(
                                VisitStatus.CHECKED_IN))

                .checkedOutVisitors(
                        visitRepository.countByStatus(
                                VisitStatus.CHECKED_OUT))

                .rejectedVisits(
                        visitRepository.countByStatus(
                                VisitStatus.REJECTED))

                .totalUsers(
                        userRepository.count())

                .build();
    }
}
