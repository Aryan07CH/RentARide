package com.rentaride.dto.request;

import lombok.Data;

@Data
public class PickupPointRequest {
    private String pickupPointName;
    private Long cityId;
}
