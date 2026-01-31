package com.rentaride.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PickupPointRequest {

    @NotBlank(message = "Pickup point name is required")
    private String pickupPointName;

    @NotNull(message = "City ID is required")
    private Long cityId;
}