package com.visitor.management.system.entity;

import java.util.HashSet;
import java.util.Set;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
	 @Id
	    @GeneratedValue(strategy =
	            GenerationType.IDENTITY)
	    private Long id;

	    private String firstName;

	    private String lastName;

	    @Column(unique = true)
	    private String email;

	    private String password;

	    private boolean enabled;

	    @ManyToMany(fetch = FetchType.EAGER)
	    @JoinTable(
	            name = "user_roles",
	            joinColumns = @JoinColumn(name = "user_id"),
	            inverseJoinColumns = @JoinColumn(name = "role_id")
	    )
	    @Builder.Default
	    private Set<Role> roles = new HashSet<>();
}
