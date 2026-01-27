package com.rentaride.service;

import com.rentaride.entity.User;
import com.rentaride.entity.Vehicle;
import com.rentaride.entity.Vendor;
import com.rentaride.enums.UserStatus;
import com.rentaride.enums.VehicleStatus;
import com.rentaride.enums.VerificationStatus;
import com.rentaride.exception.ResourceNotFoundException;
import com.rentaride.repository.UserRepository;
import com.rentaride.repository.VehicleRepository;
import com.rentaride.repository.VendorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final VendorRepository vendorRepository;
    private final VehicleRepository vehicleRepository;
    private final UserRepository userRepository;

    @Transactional
    public void updateVendorVerificationStatus(Long vendorId, VerificationStatus status) {
        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found"));
        vendor.setVerificationStatus(status);
        vendorRepository.save(vendor);
    }

    @Transactional
    public void approveVehicle(Long vehicleId) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));
        vehicle.setStatus(VehicleStatus.APPROVED);
        vehicleRepository.save(vehicle);
    }

    @Transactional
    public void rejectVehicle(Long vehicleId) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));
        vehicle.setStatus(VehicleStatus.PENDING);
        vehicleRepository.save(vehicle);
    }

    @Transactional
    public void blockUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setStatus(UserStatus.BLOCKED);
        userRepository.save(user);
    }

    @Transactional
    public void unblockUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setStatus(UserStatus.ACTIVE);
        userRepository.save(user);
    }
}