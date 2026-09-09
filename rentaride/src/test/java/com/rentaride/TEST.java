package com.rentaride;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
public class TEST {
        public static void main(String[] args) {
            System.out.println(
                    new BCryptPasswordEncoder().encode("admin@123")
            );
        }

}
