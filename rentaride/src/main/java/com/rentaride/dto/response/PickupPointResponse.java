package com.rentaride.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class PickupPointResponse {
    private Long pickupPointId;
    private String pickupPointName;
    private String cityName;
}
