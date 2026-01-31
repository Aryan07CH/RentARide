package com.rentaride.service;

import com.rentaride.dto.request.VehicleRequest;
import com.rentaride.dto.response.VehicleResponse;
import com.rentaride.entity.PickupPoint;
import com.rentaride.entity.Vehicle;
import com.rentaride.entity.Vendor;
import com.rentaride.enums.VehicleStatus;
import com.rentaride.enums.VehicleType;
import com.rentaride.exception.ForbiddenException;
import com.rentaride.exception.ResourceNotFoundException;
import com.rentaride.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final VendorService vendorService;
    private final CityService cityService;

    @Transactional
    public VehicleResponse addVehicle(Long vendorId, VehicleRequest request) {
        Vendor vendor = vendorService.findById(vendorId);
        vendorService.checkVendorApproval(vendor);

        PickupPoint pickupPoint = cityService.getPickupPointById(request.getPickupPointId());

        // ==================== VALIDATION FOR NEW FIELDS ====================
        validateVehicleRequest(request);
        // ===================================================================

        Vehicle vehicle = new Vehicle();
        vehicle.setModel(request.getModel());
        vehicle.setType(request.getType());
        vehicle.setPricePerDay(request.getPricePerDay());
        vehicle.setAvailability(true);
        vehicle.setStatus(VehicleStatus.PENDING);
        vehicle.setVendor(vendor);
        vehicle.setPickupPoint(pickupPoint);

        // ==================== SET NEW FIELDS ====================
        vehicle.setMileage(request.getMileage());
        vehicle.setFuelType(request.getFuelType());
        vehicle.setNumberOfSeats(request.getNumberOfSeats());
        vehicle.setRegistrationNumber(request.getRegistrationNumber().toUpperCase());
        // ========================================================

        vehicle = vehicleRepository.save(vehicle);
        return convertToResponse(vehicle);
    }

    @Transactional
    public VehicleResponse updateVehicle(Long vendorId, Long vehicleId, VehicleRequest request) {
        Vehicle vehicle = findById(vehicleId);

        if (!vehicle.getVendor().getUserId().equals(vendorId)) {
            throw new ForbiddenException("You can only update your own vehicles");
        }

        PickupPoint pickupPoint = cityService.getPickupPointById(request.getPickupPointId());

        // ==================== CHECK REGISTRATION NUMBER IF CHANGED ====================
        if (!vehicle.getRegistrationNumber().equalsIgnoreCase(request.getRegistrationNumber())) {
            if (vehicleRepository.existsByRegistrationNumber(request.getRegistrationNumber().toUpperCase())) {
                throw new IllegalArgumentException("Vehicle with this registration number already exists");
            }
            vehicle.setRegistrationNumber(request.getRegistrationNumber().toUpperCase());
        }
        // ==============================================================================

        validateVehicleRequest(request);

        vehicle.setModel(request.getModel());
        vehicle.setType(request.getType());
        vehicle.setPricePerDay(request.getPricePerDay());
        vehicle.setPickupPoint(pickupPoint);
        vehicle.setMileage(request.getMileage());
        vehicle.setFuelType(request.getFuelType());
        vehicle.setNumberOfSeats(request.getNumberOfSeats());

        vehicle = vehicleRepository.save(vehicle);
        return convertToResponse(vehicle);
    }

    // ==================== NEW VALIDATION METHOD ====================
    private void validateVehicleRequest(VehicleRequest request) {
        // For cars, numberOfSeats is mandatory
        if (request.getType() == VehicleType.CAR) {
            if (request.getNumberOfSeats() == null) {
                throw new IllegalArgumentException("Number of seats is required for cars");
            }
            if (request.getNumberOfSeats() < 2 || request.getNumberOfSeats() > 10) {
                throw new IllegalArgumentException("Number of seats must be between 2 and 10 for cars");
            }
        }

        // For bikes, numberOfSeats should be null
        if (request.getType() == VehicleType.BIKE && request.getNumberOfSeats() != null) {
            throw new IllegalArgumentException("Number of seats should not be specified for bikes");
        }

        // Validate mileage
        if (request.getMileage().compareTo(java.math.BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Mileage must be greater than 0");
        }
    }
    // ===============================================================

    public Vehicle findById(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));
    }

    public List<VehicleResponse> getVehiclesByVendor(Long vendorId) {
        return vehicleRepository.findByVendor_UserId(vendorId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<VehicleResponse> getAvailableVehiclesByPickupPoint(Long pickupPointId) {
        return vehicleRepository.findAvailableVehiclesByPickupPoint(pickupPointId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // ==================== NEW METHOD: Get all vehicles ====================
    public List<VehicleResponse> getAllVehicles() {
        return vehicleRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    // ======================================================================

    public List<VehicleResponse> getPendingVehicles() {
        return vehicleRepository.findByStatus(VehicleStatus.PENDING).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public void updateVehicleAvailability(Long vehicleId, Boolean availability) {
        Vehicle vehicle = findById(vehicleId);
        vehicle.setAvailability(availability);
        vehicleRepository.save(vehicle);
    }

    private VehicleResponse convertToResponse(Vehicle vehicle) {

        String cityName = null;
        if (vehicle.getPickupPoint() != null && vehicle.getPickupPoint().getCity() != null) {
            cityName = vehicle.getPickupPoint().getCity().getCityName();
        }

        return new VehicleResponse(
                vehicle.getVehicleId(),
                vehicle.getModel(),
                vehicle.getType(),
                vehicle.getPricePerDay(),
                vehicle.getAvailability(),
                vehicle.getStatus(),
                vehicle.getMileage(),
                vehicle.getFuelType(),
                vehicle.getNumberOfSeats(),
                vehicle.getVendor().getUserId(),
                vehicle.getVendor().getName(),
                vehicle.getPickupPoint().getPickupPointId(),
                vehicle.getPickupPoint().getPickupPointName(),
                cityName,                               // ✅ SAFE
                vehicle.getRegistrationNumber()
        );
    }


}