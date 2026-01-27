
// BookingResponse.java
package com.rentaride.dto.response;

import com.rentaride.enums.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private Long bookingId;
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal totalAmount;
    private BookingStatus bookingStatus;
    private Long customerId;
    private String customerName;
    private Long vehicleId;
    private String vehicleModel;
}
