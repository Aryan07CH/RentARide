package com.rentaride;

import com.rentaride.entity.User;
import com.rentaride.enums.Role;
import com.rentaride.enums.UserStatus;
import com.rentaride.repository.UserRepository;
import com.rentaride.service.AuthService;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class RentARideApplication {
	public static void main(String[] args) {
		SpringApplication.run(RentARideApplication.class, args);



	}
}