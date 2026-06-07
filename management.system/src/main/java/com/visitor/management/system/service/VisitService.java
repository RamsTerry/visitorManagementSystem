package com.visitor.management.system.service;

import java.util.List;

import com.visitor.management.system.dto.ScheduleVisitRequest;
import com.visitor.management.system.dto.VisitResponse;

public interface VisitService {
	 VisitResponse scheduleVisit(
	            ScheduleVisitRequest request);

	    VisitResponse approveVisit(Long id);

	    VisitResponse rejectVisit(Long id);

	    List<VisitResponse> getAllVisits();

	    VisitResponse getVisit(Long id);
	    
	    VisitResponse checkIn(String qrToken);

	    VisitResponse checkOut(String qrToken);
	    
	    List<VisitResponse>
	    getVisitorHistory(
	            Long visitorId);
	    
	    List<VisitResponse> getPendingVisits();
	    
	    List<VisitResponse> getApprovedVisits();
}
