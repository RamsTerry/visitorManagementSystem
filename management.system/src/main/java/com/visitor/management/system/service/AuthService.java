package com.visitor.management.system.service;

import com.visitor.management.system.dto.LoginRequest;
import com.visitor.management.system.dto.LoginResponse;

public interface AuthService {
	 LoginResponse login(LoginRequest request);
}
