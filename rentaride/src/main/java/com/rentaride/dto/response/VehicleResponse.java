package com.rentaride.dto.response;

import com.rentaride.enums.FuelType;
import com.rentaride.enums.VehicleStatus;
import com.rentaride.enums.VehicleType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VehicleResponse {
    private Long vehicleId;
    private String model;
    private VehicleType type;
    private BigDecimal pricePerDay;
    private Boolean availability;
    private VehicleStatus status;

    // ==================== NEW FIELDS ====================

    private BigDecimal mileage;
    private FuelType fuelType;
    private Integer numberOfSeats;

    // ====================================================

    private Long vendorId;
    private String vendorName;
    private Long pickupPointId;
    private String pickupPointName;
    private String cityName;
    private String registrationNumber;
}