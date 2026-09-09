# 🚗 RentARide – Vehicle Rental Management System

RentARide is a full-stack, web-based **Vehicle Rental Management System** designed to digitize and streamline the traditional vehicle rental process. The platform connects **Customers**, **Vendors**, and **Admins** on a single, secure, and centralized system with role-based access control.

---

## 📌 Project Overview

Traditional vehicle rental systems rely heavily on manual processes such as phone calls, paper records, and physical visits, leading to inefficiency, double bookings, and poor user experience.

**RentARide** solves these problems by providing:
- Online vehicle search and booking (24/7)
- Secure authentication using JWT
- Vendor identity verification (Aadhaar / PAN)
- Real-time availability and booking conflict prevention
- Integrated payment handling
- Rating and review system

This project is developed as a **CDAC Final Academic Project** and follows industry-standard architecture and security practices.

---

## ✨ Key Features

- 🔐 JWT-based authentication & role-based authorization  
- 👥 Multi-role system: **Admin, Vendor, Customer**  
- 🚘 Vehicle listing and management  
- 📅 Real-time booking with conflict prevention  
- 💳 Payment processing (simulated)  
- ⭐ Ratings and reviews  
- 📱 Fully responsive UI using Bootstrap  
- 🧩 Modular and scalable architecture  

---

## 🏗️ System Architecture

The application follows a **Layered Architecture**:
React Frontend
      ↓
Axios (HTTP Requests with JWT)
      ↓
Spring Security (JWT Validation)
      ↓
REST Controllers
      ↓
Service Layer (Business Logic)
      ↓
Spring Data JPA
      ↓
MySQL Database


---

## 🛠️ Technology Stack

### Backend
- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA (Hibernate)
- JWT Authentication
- MySQL
- Maven
- BCrypt Password Encryption

### Frontend
- React.js 18
- React Router
- Bootstrap 5 / React Bootstrap
- Axios
- JWT Decode
- React Toastify

### Tools
- IntelliJ IDEA
- VS Code
- Postman
- MySQL Workbench
- Git & GitHub

---

## 👥 User Roles

### 👑 Admin
- Approve / reject vendors and vehicles
- Manage users (block/unblock)
- View all bookings and payments
- Monitor system activity

### 🚗 Vendor
- Register using Aadhaar or PAN
- Add and manage vehicles
- Set pricing and availability
- View bookings and earnings

### 👤 Customer
- Search vehicles by city and pickup point
- Book vehicles
- Make payments
- Cancel bookings
- Rate and review vehicles

---

## 🗄️ Database Overview

Main entities:
- Users
- Vendors
- Customers
- Vehicles
- Cities
- Pickup Points
- Bookings
- Payments
- Ratings

The database is fully normalized and supports:
- One-to-One, One-to-Many relationships
- Booking conflict prevention
- Secure and consistent data storage

---

## 🔐 Security Features

- JWT-based stateless authentication
- Role-Based Access Control (RBAC)
- BCrypt password hashing
- Encrypted Aadhaar / PAN storage (hash only)
- Secure REST APIs using Spring Security
- Backend & frontend input validation

---

## 🚀 Installation & Setup

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8+
- Maven

### Backend Setup
```bash
cd rentaride-backend
mvn clean package
java -jar target/rentaride-1.0.0.jar

cd rentaride-frontend
npm install
npm start
```


🧪 Testing

Unit Testing: JUnit, Mockito

API Testing: Postman

Manual UI Testing

Booking conflict and security test cases implemented

🔮 Future Enhancements

Real payment gateway integration (Razorpay / Stripe)

Advanced search and filters

Email & SMS notifications

Mobile app (React Native)

Analytics dashboard

Multi-language support

🎓 Academic Value

Demonstrates full-stack development skills

Uses industry-standard tools and architecture

Solves a real-world business problem

Suitable for CDAC Final Evaluation

Strong portfolio project

📄 Project Details

Project Name: RentARide

Project Type: CDAC Final Academic Project

Year: 2026

Developed By: [Your Name]
