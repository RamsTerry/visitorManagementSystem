package com.visitor.management.system.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.visitor.management.system.dto.AuditLogResponse;
import com.visitor.management.system.entity.AuditLog;
import com.visitor.management.system.repository.AuditLogRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuditServiceImpl implements AuditService {

    private final AuditLogRepository repository;

    @Override
    public void log(
            String action,
            String username,
            String details) {

    	 AuditLog log =
                 AuditLog.builder()
                         .username(username)
                         .action(action)
                         .details(details)
                         .timestamp(LocalDateTime.now())
                         .build();

         repository.save(log);
    }

	@Override
	public List<AuditLogResponse> getLogs() {
		 return repository.findAll()
		            .stream()
		            .map((AuditLog log) ->
		                    AuditLogResponse.builder()
		                            .id(log.getId())
		                            .username(log.getUsername())
		                            .action(log.getAction())
		                            .description(log.getDetails())
		                            .actionDate(log.getTimestamp())
		                            .build())
		            .toList();	
	}
}
