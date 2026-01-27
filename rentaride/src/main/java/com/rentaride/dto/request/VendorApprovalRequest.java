

// VendorApprovalRequest.java
package com.rentaride.dto.request;

import com.rentaride.enums.VerificationStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class VendorApprovalRequest {
    @NotNull(message = "Verification status is required")
    private VerificationStatus verificationStatus;
}