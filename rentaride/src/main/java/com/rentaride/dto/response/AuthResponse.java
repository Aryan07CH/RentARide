
// AuthResponse.java
package com.rentaride.dto.response;

import com.rentaride.enums.Role;
import com.rentaride.enums.UserStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String email;
    private Role role;
    private Long userId;
    private String name;
    private UserStatus status;
}
