// ValidationUtil.java
package com.rentaride.util;

import com.rentaride.exception.BadRequestException;

import java.time.LocalDate;
import java.util.regex.Pattern;

public class ValidationUtil {

    private static final Pattern AADHAAR_PATTERN = Pattern.compile("^[0-9]{12}$");
    private static final Pattern PAN_PATTERN = Pattern.compile("^[A-Z]{5}[0-9]{4}[A-Z]{1}$");

    public static boolean isValidAadhaar(String aadhaar) {
        return aadhaar != null && AADHAAR_PATTERN.matcher(aadhaar).matches();
    }

    public static boolean isValidPAN(String pan) {
        return pan != null && PAN_PATTERN.matcher(pan.toUpperCase()).matches();
    }

    public static void validateVendorIdentity(String aadhaar, String pan) {
        if ((aadhaar == null || aadhaar.trim().isEmpty()) &&
                (pan == null || pan.trim().isEmpty())) {
            throw new BadRequestException("Either Aadhaar or PAN number is required");
        }

        if (aadhaar != null && !aadhaar.trim().isEmpty() && !isValidAadhaar(aadhaar)) {
            throw new BadRequestException("Invalid Aadhaar number format");
        }

        if (pan != null && !pan.trim().isEmpty() && !isValidPAN(pan)) {
            throw new BadRequestException("Invalid PAN number format");
        }
    }

    public static void validateDateRange(LocalDate startDate, LocalDate endDate) {
        if (startDate.isAfter(endDate)) {
            throw new BadRequestException("Start date must be before end date");
        }
        if (startDate.isBefore(LocalDate.now())) {
            throw new BadRequestException("Start date cannot be in the past");
        }
    }
}
