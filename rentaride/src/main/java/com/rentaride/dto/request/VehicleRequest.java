// ==================== 2. VehicleRequest.java (ADD VALIDATION) ====================
package com.rentaride.dto.request;

import com.rentaride.enums.FuelType;
import com.rentaride.enums.VehicleType;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class VehicleRequest {
    @NotBlank(message = "Model is required")
    @Size(max = 100, message = "Model name cannot exceed 100 characters")
    private String model;

    @NotNull(message = "Vehicle type is required")
    private VehicleType type;

    @NotNull(message = "Price per day is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Price must be greater than 0")
    private BigDecimal pricePerDay;

    @NotNull(message = "Pickup point is required")
    private Long pickupPointId;

    @NotNull(message = "Mileage is required")
    @DecimalMin(value = "0.1", message = "Mileage must be greater than 0")
    @DecimalMax(value = "999.99", message = "Mileage must be less than 1000")
    private BigDecimal mileage;

    @NotNull(message = "Fuel type is required")
    private FuelType fuelType;

    @Min(value = 2, message = "Number of seats must be at least 2")
    @Max(value = 10, message = "Number of seats cannot exceed 10")
    private Integer numberOfSeats;

    // ==================== ADD THIS FIELD ====================
    @NotBlank(message = "Vehicle registration number is required")
    @Size(min = 5, max = 20, message = "Registration number must be between 5 and 20 characters")
    @Pattern(regexp = "^[A-Z0-9-]+$", message = "Registration number must contain only uppercase letters, numbers, and hyphens")
    private String registrationNumber;
    // ========================================================
}
