
// EncryptionUtil.java
package com.rentaride.util;

import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

@Component
public class EncryptionUtil {

    /**
     * Simple encryption for Aadhaar/PAN (SHA-256 hashing)
     * In production, use proper encryption with AES
     */
    public String encrypt(String data) {
        if (data == null || data.trim().isEmpty()) {
            return null;
        }
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(data.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(hash);
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Encryption failed", e);
        }
    }

    /**
     * Note: SHA-256 is one-way hashing, so decryption is not possible
     * This is intentional for security
     */
}