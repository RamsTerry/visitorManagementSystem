package com.visitor.management.system;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Application {

	public static void main(String[] args) {
		SpringApplication.run(Application.class, args);
	}
/*
	@Bean
	CommandLineRunner initRoles(
	        RoleRepository roleRepository) {

	    return args -> {

	        if(roleRepository.count()==0){

	            roleRepository.save(
	                    Role.builder()
	                            .name("ROLE_ADMIN")
	                            .build());

	            roleRepository.save(
	                    Role.builder()
	                            .name("ROLE_SECURITY")
	                            .build());

	            roleRepository.save(
	                    Role.builder()
	                            .name("ROLE_RECEPTIONIST")
	                            .build());
	        }
	    };
	}
	
	@Bean
	CommandLineRunner createAdmin(
	        UserRepository userRepository,
	        RoleRepository roleRepository,
	        PasswordEncoder encoder){

	    return args -> {

	        if(userRepository
	                .findByEmail(
	                        "admin@vms.com")
	                .isEmpty()) {

	            Role role =
	                    roleRepository
	                            .findByName(
	                                    "ROLE_ADMIN")
	                            .orElseThrow();

	            User admin =
	                    User.builder()
	                            .firstName("System")
	                            .lastName("Admin")
	                            .email("admin@vms.com")
	                            .password(
	                                    encoder.encode(
	                                            "Admin@123"))
	                            .enabled(true)
	                            .build();

	            admin.getRoles()
	                    .add(role);

	            userRepository.save(admin);
	        }
	    };
	}*/
}
