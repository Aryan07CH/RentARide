// VendorResponse.java
package com.rentaride.dto.response;

import com.rentaride.enums.Role;
import com.rentaride.enums.UserStatus;
import com.rentaride.enums.VerificationStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VendorResponse {
    private Long vendorId;
    private String name;
    private String email;
    private Role role;
    private UserStatus status;
    private VerificationStatus verificationStatus;
    private LocalDateTime createdAt;
    private String aadhaarNumber; // Masked or decrypted version
    private String panNumber;     // Masked or decrypted version
}