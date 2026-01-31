// ==================== 3. UserResponse.java (ADD LICENSE NUMBER) ====================
package com.rentaride.dto.response;

import com.rentaride.enums.Role;
import com.rentaride.enums.UserStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {
    private Long userId;
    private String name;
    private String email;
    private Role role;
    private UserStatus status;
    private LocalDateTime createdAt;

    // ==================== ADD THIS FIELD ====================
    private String licenseNumber; // Only for customers
    // ========================================================
}

