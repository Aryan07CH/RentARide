// VendorService.java
package com.rentaride.service;

import com.rentaride.dto.response.VendorResponse;
import com.rentaride.entity.Vendor;
import com.rentaride.enums.VerificationStatus;
import com.rentaride.exception.ForbiddenException;
import com.rentaride.exception.ResourceNotFoundException;
import com.rentaride.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VendorService {

    private final VendorRepository vendorRepository;

    public Vendor findById(Long id) {
        return vendorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found"));
    }

    public void checkVendorApproval(Vendor vendor) {
        if (vendor.getVerificationStatus() != VerificationStatus.APPROVED) {
            throw new ForbiddenException("Vendor account is not approved. Status: " + vendor.getVerificationStatus());
        }
    }

    public List<VendorResponse> getAllVendors() {
        return vendorRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<VendorResponse> getVendorsByStatus(VerificationStatus status) {
        return vendorRepository.findByVerificationStatus(status).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    private VendorResponse convertToResponse(Vendor vendor) {
        return new VendorResponse(
                vendor.getUserId(),
                vendor.getName(),
                vendor.getEmail(),
                vendor.getRole(),
                vendor.getStatus(),
                vendor.getVerificationStatus(),
                vendor.getCreatedAt(),
                vendor.getAadhaarNumber(),  // Plain text
                vendor.getPanNumber()       // Plain text
        );
    }
}