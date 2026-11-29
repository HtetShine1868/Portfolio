# SaveBite
## AI-Powered Food Discovery & Food Waste Reduction Platform

**Developed during:** Cursor Hackathon  
**Project Type:** Full-Stack Web Application  
**GitHub:** https://github.com/HtetShine1868/savebiteee

### 1. Introduction

SaveBite is an AI-powered food discovery platform designed to reduce food waste while helping customers save money.

Restaurants, bakeries, cafés, and supermarkets often have food products approaching their expiry dates that remain suitable for consumption. Instead of throwing these products away, businesses can publish discounted promotions, allowing customers to discover and reserve affordable food for walk-in pickup.

What makes SaveBite different is its AI-powered discovery experience. Instead of relying entirely on traditional search and filters, customers can simply describe what they are looking for. The AI understands their requests and helps retrieve matching promotions from the application's actual database.

SaveBite brings together food businesses, customers, and AI technology to make surplus food easier to discover and less likely to go to waste.

### 2. The Problem

Food waste is a significant challenge for restaurants, bakeries, cafés, and other food businesses.

Businesses frequently have unsold products approaching their expiry dates. Although these products may still be suitable for consumption, finding customers before they become waste can be difficult.

Meanwhile, customers looking for affordable food often have no convenient way to discover nearby discounted promotions across different businesses.

Traditional searching requires customers to manually browse listings, compare prices, and check availability.

SaveBite addresses both challenges by connecting businesses with customers through a dedicated food promotion marketplace.

### 3. The Solution

SaveBite provides a two-sided marketplace with AI-powered food discovery.

**For Customers:**
- Discover discounted food promotions.
- Search by product name, category, shop, and location.
- Filter promotions by price and availability.
- Explore nearby food deals.
- View business profiles and shop information.
- Add businesses to favorites.
- Reserve food for walk-in pickup.
- Receive relevant email notifications.
- Use an AI chatbot to discover food through natural-language conversations.

**For Food Businesses:**
- Register as a business owner.
- Create and manage business profiles.
- Publish discounted food promotions.
- Manage product prices and available quantities.
- Set promotion schedules and food expiry information.
- View customer reservations.
- Update reservation statuses.

**Core Concept:**

Turn potential food waste into affordable food opportunities.

### 4. System Architecture

The application follows a frontend-backend architecture with separate AI integration.

**Frontend:**
React and Vite provide the customer-facing experience and business management interface.

**Backend:**
Node.js and Express handle authentication, authorization, business logic, API requests, promotion management, and reservations.

**Database:**
Supabase PostgreSQL stores users, shops, promotions, categories, reservations, favorites, and related application data.

**AI Integration:**
Google Gemini interprets natural-language requests and extracts structured search criteria. The backend uses those criteria to retrieve real matching promotions from PostgreSQL.

**External Integrations:**
- Google OAuth
- Google Gemini API
- Email notifications
- Supabase

### 5. Main Features

#### 5.1 Authentication and Role Management
- Customer and business-owner registration.
- Email and password authentication.
- Google authentication.
- JWT-based authentication.
- Role-based authorization.
- Protected customer and owner operations.

#### 5.2 Food Promotion Management
- Create, edit, and delete food promotions.
- Upload or associate product images.
- Set original and promotional prices.
- Manage available quantities.
- Set promotion start and end times.
- Record food expiry information.
- Automatically calculate promotion status.

Promotion statuses include:
- Upcoming
- Active
- Sold Out
- Expired

#### 5.3 Smart Food Discovery
- Search by food or product name.
- Filter by food category.
- Filter by price range.
- Discover promotions by city and shop.
- Find promotions ending soon.
- Explore nearby food promotions.
- View detailed promotion and business information.

#### 5.4 AI-Powered Food Discovery

The AI chatbot is one of SaveBite's central features.

Customers can ask questions naturally, such as:

- "Show me discounted pizza."
- "Find cheap bakery items near me."
- "What food promotions are available right now?"
- "Show me food under 5,000 MMK."
- "What promotions are ending soon?"

Google Gemini interprets the request and extracts relevant criteria, including:
- Product name
- Food category
- Location
- Price range
- Availability
- Promotion ending time
- Sorting preference

The backend then searches the actual database and returns matching promotions.

Customers receive helpful responses alongside real food promotion results.

#### 5.5 Walk-in Reservation System
- Reserve available food promotions.
- Select quantities within available stock.
- Validate availability through backend logic.
- Receive reservation confirmation.
- Allow business owners to manage reservations.
- Update reservation statuses.

SaveBite focuses on physical shop pickup rather than delivery.

#### 5.6 Favorite Shops
- Add and remove favorite businesses.
- View favorite shops.
- Discover promotions from favorite businesses.
- Receive notifications about new promotions from favorite shops.

#### 5.7 Email Notifications
The platform supports notifications for relevant food promotions, particularly promotions published by businesses a customer has favorited.

#### 5.8 Business Management
- Create and update shop profiles.
- Manage business information.
- Set shop locations and contact details.
- Publish and manage promotions.
- View reservations associated with business listings.

### 6. Technologies Used

**Frontend**
- React
- JavaScript
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- RESTful APIs
- JWT Authentication
- Zod Validation

**Database**
- Supabase
- PostgreSQL

**Artificial Intelligence**
- Google Gemini API

**Authentication**
- JWT
- Google OAuth

**Development Tools**
- Cursor
- Git
- GitHub
- Postman

**Deployment Configuration**
- Netlify

### 7. Technical Challenges

#### Challenge 1: Preventing AI Hallucinations

A major challenge was ensuring that the AI chatbot would not invent food products, prices, or promotion availability.

**Engineering Approach:**

I separated AI intent understanding from database retrieval.

The workflow is:

1. A customer sends a natural-language message.
2. Gemini interprets the request.
3. Gemini extracts structured search criteria.
4. The backend validates those criteria.
5. The database retrieves matching promotions.
6. The application returns real promotion information.
7. The frontend displays the results.

This approach ensures that the database remains the source of truth.

#### Challenge 2: Managing Time-Sensitive Promotions

Food promotions have limited quantities and specific availability periods.

**Engineering Approach:**

Promotion statuses are calculated using start times, end times, and remaining quantities. This helps distinguish upcoming, active, sold-out, and expired promotions.

#### Challenge 3: Role-Based Authorization

Customers and business owners require different permissions.

**Engineering Approach:**

JWT authentication and backend role checks separate customer operations from owner management operations. Owner operations also verify that a business owner can only manage their own shops and promotions.

#### Challenge 4: Reservation and Quantity Management

Customers should not be able to reserve more food than a business has available.

**Engineering Approach:**

Reservation operations require backend-side availability validation and safe quantity updates to protect inventory consistency.

### 8. Engineering Decisions

#### AI Understands. Backend Decides. Database Provides Real Data.

One of the most important architectural decisions was not allowing Gemini to independently generate food listings.

Instead:
- Gemini understands natural-language requests.
- The backend validates search criteria and business rules.
- PostgreSQL provides actual promotion information.
- The frontend presents the results.

This separation improves data reliability and keeps important business decisions outside the AI model.

#### Backend as the Source of Truth

Prices, quantities, promotion statuses, ownership, and reservation validation should be controlled by backend business logic rather than trusted to frontend input.

#### Separate Customer and Business Workflows

Role-based authorization keeps customer activities separate from business management operations.

#### Walk-in Pickup Instead of Delivery

I focused the initial platform on physical shop pickup to keep the business model practical and centered on reducing food waste.

### 9. Lessons Learned

Developing SaveBite during the Cursor Hackathon gave me an opportunity to explore how artificial intelligence can be integrated into a practical full-stack application.

I learned that building an AI-powered application involves much more than connecting an external AI API. It requires carefully separating AI responsibilities from backend business logic and ensuring that important information comes from reliable data sources.

The project also strengthened my understanding of REST API design, authentication, role-based authorization, database-driven search, reservation workflows, and frontend-backend integration.

Most importantly, SaveBite helped me understand how technology and AI can be applied to a real-world problem rather than simply building another application.

### Project Vision

SaveBite is built around three simple ideas:

**Save Food. Save Money. Reduce Waste.**

By connecting food businesses with customers through intelligent food discovery, SaveBite aims to make surplus food easier to access, affordable for customers, and less likely to be wasted.

---

### Project Links

GitHub Repository:
https://github.com/HtetShine1868/savebiteee

Project Name:
SaveBite

Hackathon:
Cursor Hackathon

Project Category:
AI-Powered Full-Stack Web Application