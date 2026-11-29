
# E-Commerce Platform

## 1. Introduction

The E-Commerce Platform is a full-stack web application designed to provide a complete online shopping experience while addressing important engineering concerns such as authentication security, inventory consistency, and reliable order processing.

The platform supports two primary user experiences: customers can discover products, manage shopping carts, and place orders, while administrators can manage products, inventory, orders, and business operations.

Rather than focusing only on shopping functionality, I designed the system with particular attention to backend reliability, security, and the challenges that arise when multiple users interact with shared inventory.

My goal was to build a practical e-commerce system that demonstrates both full-stack development capabilities and real-world software engineering principles.

## 2. The Problem

Traditional small-scale online shopping systems can encounter several technical and operational challenges:

- Customers need a convenient way to discover products among large catalogs.
- Unverified accounts can create opportunities for fake registrations and unreliable orders.
- Authentication systems must securely manage different login methods.
- Multiple customers may attempt to purchase the last available item simultaneously.
- Repeated checkout submissions can accidentally create duplicate orders.
- Administrators need an efficient way to manage products, stock, and customer orders.
- Customer shopping experiences should be personalized rather than limited to static product listings.

These challenges require more than basic CRUD operations. They require careful consideration of security, data consistency, and transaction management.

## 3. The Solution

I developed a full-stack e-commerce platform using React and Spring Boot.

The customer-facing application provides:

- Email registration with verification.
- Google and Facebook authentication.
- Product browsing, searching, and filtering.
- Personalized product recommendations.
- Shopping cart management.
- Checkout and order confirmation.
- Order history and receipt access.

The administrative application provides:

- Product creation and management.
- Product image uploads.
- Price, stock, and shipping configuration.
- Order management.
- Customer order and delivery information.
- Administrative analytics.

The backend handles authentication, authorization, business logic, product operations, and order processing through REST APIs.

## 4. System Architecture

The system follows a frontend-backend architecture with clearly separated responsibilities.

### Architecture Overview

Customer / Administrator
        |
        v
React Frontend
        |
        v
Spring Boot REST API
        |
        +---- Authentication & Authorization
        |
        +---- Product Management
        |
        +---- Search & Filtering
        |
        +---- Recommendation Logic
        |
        +---- Shopping Cart
        |
        +---- Checkout & Order Management
        |
        +---- Admin Management
        |
        v
Supabase PostgreSQL Database
        |
        +---- User Data
        +---- Product Data
        +---- Orders
        +---- Inventory

Additional Integrations:

- Google OAuth2
- Facebook OAuth2
- JWT Authentication
- Supabase Storage for product images
- Email service for verification

### Architectural Responsibilities

Frontend:
Handles user interaction, page navigation, product presentation, shopping cart interfaces, and administrative dashboards.

Backend:
Handles business rules, authentication, authorization, validation, order processing, and database communication.

Database:
Stores persistent application data, including users, products, inventory, and orders.

External Services:
Provide social authentication, image storage, and email delivery.

## 5. Main Features

### A. Secure Authentication

- Email registration.
- Email verification.
- Google OAuth2.
- Facebook OAuth2.
- JWT-based authentication.
- Role-based access control.
- Login and logout.

### B. Product Discovery

- Product catalog.
- Search functionality.
- Category and product filtering.
- Product details.
- Product recommendations.

### C. Shopping Cart

- Add and remove products.
- Update quantities.
- Review selected products.
- Calculate order totals.

### D. Checkout and Order Management

- Checkout confirmation.
- Order creation.
- Purchase receipts.
- Order history.
- Order information management.

### E. Inventory Management

- Product stock management.
- Inventory updates.
- Stock availability validation.
- Protection against overselling through concurrency-aware order processing.

### F. Administration

- Create and update products.
- Upload product images.
- Configure prices and shipping costs.
- Manage orders.
- View customer order information.
- Monitor business analytics.

## 6. Technologies

Frontend:
- React
- JavaScript
- CSS
- REST API Integration

Backend:
- Java 21
- Spring Boot 3.3.5
- Spring Security
- Spring Data JPA
- JWT
- OAuth2

Database and Storage:
- Supabase PostgreSQL
- Supabase Storage

Authentication:
- Google OAuth2
- Facebook OAuth2
- Email Verification

Deployment:
- Vercel (Frontend)
- Render (Backend)

## 7. Technical Challenges

### Challenge 1: Authentication Across Multiple Providers

Supporting email registration alongside Google and Facebook authentication introduces different authentication flows.

The challenge was to maintain a consistent authentication experience while ensuring that protected backend resources remain accessible only to authorized users.

Approach:
- Separate authentication responsibilities.
- Use JWT for authenticated API access.
- Integrate OAuth2 providers.
- Apply backend authorization rules.
- Require email verification for email-based registration.

### Challenge 2: Concurrent Inventory Updates

Consider a product with only one item remaining.

If two customers attempt to purchase it simultaneously, both requests could potentially read the same available stock before either transaction updates the database.

This creates a race condition and can result in overselling.

This is an inventory concurrency problem.

The system design must ensure that stock validation and inventory updates are performed safely within transactional boundaries.

### Challenge 3: Duplicate Checkout Requests

Users may accidentally submit checkout multiple times due to repeated clicks, network delays, or retries.

This can lead to duplicate order creation.

Idempotency is an important solution: repeated submissions using the same idempotency key should not create multiple independent orders.

### Challenge 4: Protecting Backend APIs

The application must protect against unauthorized access, invalid input, and SQL injection.

Approach:
- Backend request validation.
- Parameterized database queries through JPA.
- Authentication and authorization.
- Secure password handling.
- Controlled API access.

## 8. Engineering Decisions

### Separation of Frontend and Backend

I chose React and Spring Boot as separate applications to maintain clear responsibilities and independent deployment.

### JWT Authentication

JWT provides a mechanism for authenticated API requests without requiring traditional server-side session management for every request.

### Email Verification

Email verification helps reduce fake email registrations and ensures that email-based accounts can receive important account-related communication.

### Supabase

Supabase provides managed PostgreSQL database and object storage capabilities, reducing infrastructure management requirements.

### Idempotent Checkout

Idempotency helps prevent duplicate orders when clients retry the same checkout operation.

### Inventory Concurrency Control

Inventory updates must account for simultaneous purchase requests. Transactional locking or atomic conditional stock updates can prevent two customers from successfully purchasing the same final item.

### Redis and Caching Considerations

Caching product information and frequently accessed categories can reduce repeated database queries. Cache invalidation must be coordinated with product updates.

## 9. Lessons Learned

Building this platform helped me understand that developing an e-commerce application involves much more than implementing product listings and shopping carts.

I gained experience in:

- Designing full-stack application architecture.
- Integrating OAuth2 and JWT authentication.
- Implementing secure REST API workflows.
- Managing relational database relationships.
- Handling inventory concurrency problems.
- Understanding idempotency in transaction processing.
- Separating business logic from presentation logic.
- Deploying frontend and backend applications independently.
- Considering security and reliability from the beginning of development.

The most important lesson was that a successful e-commerce system must protect data consistency and business operations, not simply provide a visually functional shopping experience.
