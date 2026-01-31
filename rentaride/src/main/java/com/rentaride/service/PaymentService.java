// ==================== 2. PaymentService.java (ADD ONE METHOD) ====================
package com.rentaride.service;

import com.rentaride.dto.request.PaymentRequest;
import com.rentaride.dto.response.PaymentResponse;
import com.rentaride.entity.Booking;
import com.rentaride.entity.Payment;
import com.rentaride.enums.PaymentStatus;
import com.rentaride.exception.BadRequestException;
import com.rentaride.repository.BookingRepository;
import com.rentaride.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingService bookingService;
    private final BookingRepository bookingRepository; // ADD THIS

    @Transactional
    public PaymentResponse processPayment(Long customerId, PaymentRequest request) {
        Booking booking = bookingService.findById(request.getBookingId());

        if (!booking.getCustomer().getUserId().equals(customerId)) {
            throw new BadRequestException("You can only pay for your own bookings");
        }

        if (paymentRepository.findByBooking_BookingId(booking.getBookingId()).isPresent()) {
            throw new BadRequestException("Payment already exists for this booking");
        }

        Payment payment = new Payment();
        payment.setAmount(booking.getTotalAmount());
        payment.setPaymentMode(request.getPaymentMode());
        payment.setPaymentStatus(simulatePayment());
        payment.setBooking(booking);

        payment = paymentRepository.save(payment);
        return convertToResponse(payment);
    }

    private PaymentStatus simulatePayment() {
        Random random = new Random();
        int outcome = random.nextInt(100);
        if (outcome < 90) {
            return PaymentStatus.SUCCESS;
        } else if (outcome < 95) {
            return PaymentStatus.PENDING;
        } else {
            return PaymentStatus.FAILED;
        }
    }

    public PaymentResponse getPaymentByBookingId(Long bookingId) {
        Payment payment = paymentRepository.findByBooking_BookingId(bookingId)
                .orElseThrow(() -> new BadRequestException("No payment found for this booking"));
        return convertToResponse(payment);
    }

    public List<PaymentResponse> getAllPayments() {
        return paymentRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // ==================== ADD THIS NEW METHOD ====================
    public List<PaymentResponse> getCustomerPayments(Long customerId) {
        // Get all bookings for this customer
        List<Booking> bookings = bookingRepository.findByCustomer_UserId(customerId);

        // Get payments for these bookings
        List<Payment> payments = paymentRepository.findByBookingIn(bookings);

        return payments.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    // ============================================================

    private PaymentResponse convertToResponse(Payment payment) {
        return new PaymentResponse(
                payment.getPaymentId(),
                payment.getAmount(),
                payment.getPaymentMode(),
                payment.getPaymentStatus(),
                payment.getBooking().getBookingId()
        );
    }
}
