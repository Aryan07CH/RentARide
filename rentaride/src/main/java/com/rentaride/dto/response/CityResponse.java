package com.rentaride.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CityResponse {
    private Long cityId;
    private String cityName;
}
