// EncryptionUtil.java
package com.rentaride.util;

import org.springframework.stereotype.Component;

@Component
public class EncryptionUtil {

    /**
     * No encryption - returns plain text
     */
    public String encrypt(String data) {
        return data; // Return as-is without encryption
    }

    /**
     * No decryption needed - returns plain text
     */
    public static String decrypt(String data) {
        return data; // Return as-is
    }
}