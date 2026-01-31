
// CustomerRepository.java
package com.rentaride.repository;

import com.rentaride.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
    boolean existsByLicenseNumber(String licenseNumber);
}

