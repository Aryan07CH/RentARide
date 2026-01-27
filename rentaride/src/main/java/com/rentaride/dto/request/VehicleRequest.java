
// VehicleRequest.java
package com.rentaride.dto.request;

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
}
