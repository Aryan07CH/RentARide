package com.rentaride.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PickupPointResponse {

    private Long pickupPointId;
    private String pickupPointName;
    private String cityName;
}