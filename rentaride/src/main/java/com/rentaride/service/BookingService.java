package com.rentaride.service;

import com.rentaride.dto.request.BookingRequest;
import com.rentaride.dto.response.BookingResponse;
import com.rentaride.entity.Booking;
import com.rentaride.entity.Customer;
import com.rentaride.entity.Payment;
import com.rentaride.entity.Vehicle;
import com.rentaride.enums.BookingStatus;
import com.rentaride.enums.PaymentStatus;
import com.rentaride.enums.VehicleStatus;
import com.rentaride.exception.BadRequestException;
import com.rentaride.exception.ForbiddenException;
import com.rentaride.exception.ResourceNotFoundException;
import com.rentaride.repository.BookingRepository;
import com.rentaride.repository.CustomerRepository;
import com.rentaride.repository.PaymentRepository;  // ADD THIS IMPORT
import com.rentaride.util.ValidationUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;  // ADD THIS IMPORT
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CustomerRepository customerRepository;
    private final VehicleService vehicleService;
    private final PaymentRepository paymentRepository;  // ADD THIS DEPENDENCY

    @Transactional
    public BookingResponse createBooking(Long customerId, BookingRequest request) {
        ValidationUtil.validateDateRange(request.getStartDate(), request.getEndDate());

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

        Vehicle vehicle = vehicleService.findById(request.getVehicleId());

        if (vehicle.getStatus() != VehicleStatus.APPROVED) {
            throw new BadRequestException("Vehicle is not approved for booking");
        }

        if (!vehicle.getAvailability()) {
            throw new BadRequestException("Vehicle is not available");
        }

        if (bookingRepository.existsConflictingBooking(
                vehicle.getVehicleId(),
                request.getStartDate(),
                request.getEndDate())) {
            throw new BadRequestException("Vehicle is already booked for the selected dates");
        }

        long days = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate());
        if (days <= 0) {
            days = 1;
        }
        BigDecimal totalAmount = vehicle.getPricePerDay().multiply(BigDecimal.valueOf(days));

        Booking booking = new Booking();
        booking.setStartDate(request.getStartDate());
        booking.setEndDate(request.getEndDate());
        booking.setTotalAmount(totalAmount);
        booking.setBookingStatus(BookingStatus.BOOKED);
        booking.setCustomer(customer);
        booking.setVehicle(vehicle);

        booking = bookingRepository.save(booking);
        return convertToResponse(booking);
    }

    @Transactional
    public void cancelBooking(Long customerId, Long bookingId) {
        Booking booking = findById(bookingId);

        if (!booking.getCustomer().getUserId().equals(customerId)) {
            throw new ForbiddenException("You can only cancel your own bookings");
        }

        if (booking.getBookingStatus() == BookingStatus.CANCELLED) {
            throw new BadRequestException("Booking is already cancelled");
        }

        if (booking.getStartDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("Cannot cancel a booking that has already started");
        }

        // ADD THIS CHECK - Prevent canceling bookings with successful payment
        Optional<Payment> payment = paymentRepository.findByBooking_BookingId(bookingId);
        if (payment.isPresent() && payment.get().getPaymentStatus() == PaymentStatus.SUCCESS) {
            throw new BadRequestException("Cannot cancel booking with successful payment");
        }

        booking.setBookingStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }

    public Booking findById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
    }

    public List<BookingResponse> getCustomerBookings(Long customerId) {
        return bookingRepository.findByCustomer_UserId(customerId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<BookingResponse> getVendorBookings(Long vendorId) {
        return bookingRepository.findByVehicle_Vendor_UserIdAndBookingStatus(
                        vendorId, BookingStatus.BOOKED).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // UPDATED METHOD - Now includes payment status
    private BookingResponse convertToResponse(Booking booking) {
        // Check if payment exists for this booking
        Optional<Payment> payment = paymentRepository.findByBooking_BookingId(booking.getBookingId());

        return new BookingResponse(
                booking.getBookingId(),
                booking.getStartDate(),
                booking.getEndDate(),
                booking.getTotalAmount(),
                booking.getBookingStatus(),
                booking.getCustomer().getUserId(),
                booking.getCustomer().getName(),
                booking.getVehicle().getVehicleId(),
                booking.getVehicle().getModel(),
                booking.getVehicle().getType().toString(),  // ADD vehicleType
                payment.map(Payment::getPaymentStatus).orElse(null)  // ADD paymentStatus
        );
    }
}