
// RatingService.java
package com.rentaride.service;

import com.rentaride.dto.request.RatingRequest;
import com.rentaride.entity.Customer;
import com.rentaride.entity.Rating;
import com.rentaride.entity.Vehicle;
import com.rentaride.exception.ResourceNotFoundException;
import com.rentaride.repository.CustomerRepository;
import com.rentaride.repository.RatingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RatingService {

    private final RatingRepository ratingRepository;
    private final CustomerRepository customerRepository;
    private final VehicleService vehicleService;

    @Transactional
    public Rating addRating(Long customerId, RatingRequest request) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

        Vehicle vehicle = vehicleService.findById(request.getVehicleId());

        Rating rating = new Rating();
        rating.setRating(request.getRating());
        rating.setComment(request.getComment());
        rating.setCustomer(customer);
        rating.setVehicle(vehicle);

        return ratingRepository.save(rating);
    }

    public List<Rating> getRatingsByVehicle(Long vehicleId) {
        return ratingRepository.findByVehicle_VehicleId(vehicleId);
    }

    public List<Rating> getRatingsByCustomer(Long customerId) {
        return ratingRepository.findByCustomer_UserId(customerId);
    }
}