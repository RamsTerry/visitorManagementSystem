package com.visitor.management.system.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.visitor.management.system.constant.AuditAction;
import com.visitor.management.system.constant.VisitStatus;
import com.visitor.management.system.dto.ScheduleVisitRequest;
import com.visitor.management.system.dto.VisitResponse;
import com.visitor.management.system.entity.Visit;
import com.visitor.management.system.entity.Visitor;
import com.visitor.management.system.repository.VisitRepository;
import com.visitor.management.system.repository.VisitorRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class VisitServiceImp implements VisitService {

    private final VisitRepository visitRepository;

    private final VisitorRepository visitorRepository;
    
    private final QRCodeService qrCodeService;
    
    private final AuditService auditService;

    @Override
    public VisitResponse scheduleVisit(
            ScheduleVisitRequest request) {

        Visitor visitor =
                visitorRepository.findById(
                        request.getVisitorId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Visitor not found"));

        Visit visit = Visit.builder()
                .visitor(visitor)
                .hostName(request.getHostName())
                .hostEmail(request.getHostEmail())
                .purpose(request.getPurpose())
                .visitDate(request.getVisitDate())
                .status(VisitStatus.PENDING)
                .build();

        visit = visitRepository.save(visit);
        
        auditService.log(
                AuditAction.VISIT_SCHEDULED.toString(),
                visit.getHostName(),
                visit.getVisitor().getFullName());

        return mapToResponse(visit);
    }

    @Override
    public VisitResponse approveVisit(Long id) {

    	Visit visit =
                visitRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Visit not found"));

        if (visit.getStatus() !=
                VisitStatus.PENDING) {

            throw new RuntimeException(
                    "Only pending visits can be approved");
        }

        visit.setStatus(
                VisitStatus.APPROVED);

//        String qrContent =
//                "VISIT_ID="
//                + visit.getId()
//                + ";VISITOR="
//                + visit.getVisitor()
//                        .getFullName();
//        String qrContent =
//                "{\"visitId\":"
//                + visit.getId()
//                + "}";

        String qrToken =
                UUID.randomUUID()
                        .toString();	
        String qrContent =qrToken;
        String qrPath =
                qrCodeService.generateQRCode(
                        qrContent,
                        "visit_" + visit.getId());

        visit.setQrCodePath(qrPath);
        visit.setQrToken(qrToken);

        visit =visitRepository.save(visit);
        
        auditService.log(
                AuditAction.VISIT_APPROVED.toString(),
                visit.getHostName(),
                visit.getVisitor().getFullName());

        return mapToResponse(visit);
    }

    @Override
    public VisitResponse rejectVisit(Long id) {

        Visit visit =
                visitRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Visit not found"));

        visit.setStatus(
                VisitStatus.REJECTED);

        visitRepository.save(visit);
        
        auditService.log(
                AuditAction.VISITOR_REGISTERED.toString(),
                visit.getHostName(),
                visit.getVisitor().getFullName());

        return mapToResponse(visit);
    }

    @Override
    public List<VisitResponse> getAllVisits() {

        return visitRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public VisitResponse getVisit(Long id) {

        Visit visit =
                visitRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Visit not found"));

        return mapToResponse(visit);
    }

    private VisitResponse mapToResponse(
            Visit visit) {

    	return VisitResponse.builder()
                .id(visit.getId())
                .visitorId(
                        visit.getVisitor().getId())
                .visitorName(
                        visit.getVisitor().getFullName())
                .hostName(
                        visit.getHostName())
                .hostEmail(
                        visit.getHostEmail())
                .purpose(
                        visit.getPurpose())
                .visitDate(
                        visit.getVisitDate())
                .status(
                        visit.getStatus().name())
                .qrCodePath(
                        visit.getQrCodePath())
                .build();
    }

	@Override
	public VisitResponse checkIn(String qrToken) {
	    Visit visit =
	    		visitRepository
                .findByQrToken(
                        qrToken)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid QR Code"));
	    if (visit.getStatus()
	            == VisitStatus.CHECKED_IN) {

	        throw new RuntimeException(
	                "Visitor already checked in");
	    }

	    if (visit.getStatus()
	            == VisitStatus.CHECKED_OUT) {

	        throw new RuntimeException(
	                "Visit already completed");
	    }

	    if (visit.getStatus()
	            == VisitStatus.REJECTED) {

	        throw new RuntimeException(
	                "Visit was rejected");
	    }

	    if (visit.getStatus()
	            != VisitStatus.APPROVED) {

	        throw new RuntimeException(
	                "Visit is not approved");
	    }

	    visit.setStatus(
	            VisitStatus.CHECKED_IN);

	    visit.setCheckInTime(
	            LocalDateTime.now());

	    visit =
	            visitRepository.save(visit);
	    
        auditService.log(
                AuditAction.VISITOR_CHECKED_IN.toString(),
                visit.getHostName(),
                visit.getVisitor().getFullName());

	    return mapToResponse(visit);
	}

	@Override
	public VisitResponse checkOut(String qrToken) {
		Visit visit =
				visitRepository
                .findByQrToken(qrToken)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid QR Code"));

		if (visit.getStatus()
		        == VisitStatus.CHECKED_OUT) {
		
		    throw new RuntimeException(
		            "Visitor already checked out");
		}
		
		if (visit.getStatus()
		        != VisitStatus.CHECKED_IN) {
		
		    throw new RuntimeException(
		            "Visitor must check in first");
		}

	    visit.setStatus(
	            VisitStatus.CHECKED_OUT);

	    visit.setCheckOutTime(
	            LocalDateTime.now());

	    visit =
	            visitRepository.save(visit);
	    
        auditService.log(
                AuditAction.VISITOR_CHECKED_OUT.toString(),
                visit.getHostName(),
                visit.getVisitor().getFullName());

	    return mapToResponse(visit);
	}

	@Override
	public List<VisitResponse> getVisitorHistory(Long visitorId) {
		return visitRepository
	            .findByVisitorId(
	                    visitorId)
	            .stream()
	            .map(this::mapToResponse)
	            .toList();
	}

	@Override
	public List<VisitResponse> getPendingVisits() {
		  return visitRepository
		            .findByStatus(VisitStatus.PENDING)
		            .stream()
		            .map(this::mapToResponse)
		            .toList();
	}
	
	@Override
	public List<VisitResponse> getApprovedVisits() {

	    return visitRepository
	            .findByStatus(
	                    VisitStatus.APPROVED)
	            .stream()
	            .map(this::mapToResponse)
	            .toList();
	}

}
