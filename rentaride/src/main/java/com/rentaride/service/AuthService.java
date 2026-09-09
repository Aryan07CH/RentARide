package com.rentaride.service;

import com.rentaride.dto.request.CustomerRegisterRequest;
import com.rentaride.dto.request.LoginRequest;
import com.rentaride.dto.request.VendorRegisterRequest;
import com.rentaride.dto.response.AuthResponse;
import com.rentaride.entity.Customer;
import com.rentaride.entity.User;
import com.rentaride.entity.Vendor;
import com.rentaride.enums.Role;
import com.rentaride.enums.UserStatus;
import com.rentaride.enums.VerificationStatus;
import com.rentaride.exception.BadRequestException;
import com.rentaride.exception.ForbiddenException;
import com.rentaride.repository.CustomerRepository;
import com.rentaride.repository.UserRepository;
import com.rentaride.repository.VendorRepository;
import com.rentaride.util.EncryptionUtil;
import com.rentaride.util.ValidationUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final VendorRepository vendorRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserService userService;
    private final EncryptionUtil encryptionUtil;

    @Transactional
    public AuthResponse registerCustomer(CustomerRegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already exists");
        }

        // ==================== ADD LICENSE NUMBER CHECK ====================
        if (customerRepository.existsByLicenseNumber(request.getLicenseNumber())) {
            throw new BadRequestException("License number already registered");
        }
        // ==================================================================

        Customer customer = new Customer();
        customer.setName(request.getName());
        customer.setEmail(request.getEmail());
        customer.setPassword(passwordEncoder.encode(request.getPassword()));
        customer.setRole(Role.CUSTOMER);
        customer.setStatus(UserStatus.ACTIVE);

        // ==================== ADD LICENSE NUMBER ====================
        customer.setLicenseNumber(request.getLicenseNumber().toUpperCase());
        // ============================================================

        customer = customerRepository.save(customer);

        String token = generateToken(customer.getEmail());

        return new AuthResponse(
                token,
                customer.getEmail(),
                customer.getRole(),
                customer.getUserId(),
                customer.getName(),
                customer.getStatus()
        );
    }


    @Transactional
    public AuthResponse registerVendor(VendorRegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already exists");
        }

        ValidationUtil.validateVendorIdentity(request.getAadhaarNumber(), request.getPanNumber());

        String encryptedAadhaar = null;
        String encryptedPan = null;

        if (request.getAadhaarNumber() != null && !request.getAadhaarNumber().trim().isEmpty()) {
            encryptedAadhaar = encryptionUtil.encrypt(request.getAadhaarNumber());
            if (vendorRepository.existsByAadhaarNumber(encryptedAadhaar)) {
                throw new BadRequestException("Aadhaar number already registered");
            }
        }

        if (request.getPanNumber() != null && !request.getPanNumber().trim().isEmpty()) {
            encryptedPan = encryptionUtil.encrypt(request.getPanNumber().toUpperCase());
            if (vendorRepository.existsByPanNumber(encryptedPan)) {
                throw new BadRequestException("PAN number already registered");
            }
        }

        Vendor vendor = new Vendor();
        vendor.setName(request.getName());
        vendor.setEmail(request.getEmail());
        vendor.setPassword(passwordEncoder.encode(request.getPassword()));
        vendor.setRole(Role.VENDOR);
        vendor.setAadhaarNumber(encryptedAadhaar);
        vendor.setPanNumber(encryptedPan);
        vendor.setVerificationStatus(VerificationStatus.PENDING);
        vendor.setStatus(UserStatus.ACTIVE); // Set default status

        vendor = vendorRepository.save(vendor);

        String token = generateToken(vendor.getEmail());

        return new AuthResponse(
                token,
                vendor.getEmail(),
                vendor.getRole(),
                vendor.getUserId(),
                vendor.getName(),
                vendor.getStatus() // Include status in response
        );
    }

    public AuthResponse login(LoginRequest request) {
        User user = userService.findByEmail(request.getEmail());

        System.out.println("Email = " + request.getEmail());
        System.out.println("Entered Password = " + request.getPassword());
        System.out.println("DB Hash = " + user.getPassword());

        System.out.println(
                "MATCHES = " +
                        passwordEncoder.matches(
                                request.getPassword(),
                                user.getPassword()
                        )
        );

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        // ==================== CHECK IF USER IS BLOCKED ====================
        if (user.getStatus() == UserStatus.BLOCKED) {
            throw new ForbiddenException("Your account has been blocked by the administrator. Please contact support for assistance.");
        }
        // ==================================================================

        String token = generateToken(user.getEmail());

        return new AuthResponse(
                token,
                user.getEmail(),
                user.getRole(),
                user.getUserId(),
                user.getName(),
                user.getStatus() // Include status in response
        );
    }

    private String generateToken(String email) {
        UserDetails userDetails = userService.userDetailsService().loadUserByUsername(email);
        return jwtService.generateToken(userDetails);
    }
}