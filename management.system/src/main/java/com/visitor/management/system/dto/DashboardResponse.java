package com.visitor.management.system.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardResponse {
    private long totalVisitors;

    private long totalVisits;

    private long pendingVisits;

    private long approvedVisits;

    private long checkedInVisitors;

    private long checkedOutVisitors;

    private long rejectedVisits;

    private long totalUsers;
}
