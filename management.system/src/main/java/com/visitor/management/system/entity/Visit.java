package com.visitor.management.system.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.visitor.management.system.constant.VisitStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "visits")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Visit {
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    @ManyToOne
	    @JoinColumn(name = "visitor_id")
	    private Visitor visitor;

	    private String hostName;

	    private String hostEmail;

	    private String purpose;

	    private LocalDate visitDate;

	    private LocalDateTime checkInTime;

	    private LocalDateTime checkOutTime;

	    @Enumerated(EnumType.STRING)
	    private VisitStatus status;

		private String qrCodePath;
	    
	    @Column(unique = true)
	    private String qrToken;
}
