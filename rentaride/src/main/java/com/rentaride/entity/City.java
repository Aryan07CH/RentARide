package com.rentaride.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "cities")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class City {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "city_id")
    private Long cityId;

    @Column(name = "city_name", nullable = false, unique = true, length = 100)
    private String cityName;

    @JsonBackReference
    @OneToMany(mappedBy = "city", cascade = CascadeType.ALL)
    private List<PickupPoint> pickupPoints = new ArrayList<>();
}