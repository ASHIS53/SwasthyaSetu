# HealthSetu: Production-Ready Healthcare Platform Architecture Blueprint

## CHAPTER 1: EXECUTIVE SUMMARY

### Product Overview
HealthSetu is a comprehensive, omni-channel healthcare platform designed specifically for the Indian market. It bridges the gap between patients and healthcare providers by integrating physical appointment booking, virtual consultations, and family healthcare management into a single, unified ecosystem.

### Vision
To democratize access to high-quality healthcare in India by empowering patients with accessible care and equipping doctors with seamless practice management tools.

### Mission
To build a scalable, secure, and user-centric platform that simplifies the healthcare journey, from discovering the right doctor to managing medical records and post-consultation follow-ups.

### Problem Statement
The Indian healthcare sector suffers from fragmented medical records, long waiting times at clinics, difficulty in finding verified specialists, and a lack of unified systems for families to manage the healthcare of dependents (children and seniors). 

### Business Goals
- **Onboard 5,000+ Verified Doctors** in the first 12 months.
- **Acquire 100,000+ Active Patients** within the first year of MVP launch.
- **Achieve 20,000+ Monthly Consultations** (both physical and virtual).

### Success Metrics
- **CAC (Customer Acquisition Cost):** Keep under ₹150 per user.
- **LTV (Life Time Value):** Increase through recurring family appointments.
- **DAU/MAU Ratio:** Target 25% for high engagement.
- **Platform Uptime:** 99.99% availability.
- **No-Show Rate:** Reduce clinic no-shows to < 5% via automated reminders.

### Target Market
- **Primary:** Urban and semi-urban Indian residents (Age 25-50) managing healthcare for themselves, their children, and aging parents.
- **Secondary:** Independent clinics and mid-sized hospitals looking to digitize their operations.

---

## CHAPTER 2: COMPETITIVE ANALYSIS

### Competitors Analyzed: Practo & eSanjeevani

| Feature / Aspect | Practo | eSanjeevani (Govt) | HealthSetu (Our Platform) |
| :--- | :--- | :--- | :--- |
| **Target Audience** | Urban, high-income | Rural & Urban (Free Govt Service) | Urban, Semi-urban, Family-focused |
| **Strengths** | Massive doctor network, mature product | Free, government-backed, wide reach | Family-first approach, modern UI/UX, integrated physical/virtual care |
| **Weaknesses** | High commission rates, cluttered UI, generic | Poor UI/UX, frequent downtimes, limited private doctors | New entrant, needs initial doctor network bootstrapping |
| **Market Gaps** | Lacks dedicated "Family Care" features (managing parents' health centrally) | No integration with private premium clinics | N/A |

### Opportunity Areas
1. **Family Healthcare Management:** A single account managing profiles, appointments, and records for the whole family.
2. **Modern Tech Stack:** Faster loading times, better video quality (Agora), and reliable real-time chat.
3. **Doctor-Centric Tools:** Lower commissions and better software for doctors to manage their physical clinics.

---

## CHAPTER 3: USER PERSONAS

### 1. Patient Persona
- **Name:** Rahul Verma (35)
- **Demographics:** IT Professional, Married, lives in Bangalore. Parents live in tier-2 city.
- **Goals:** Wants to quickly book pediatricians for his daughter and arrange online consultations for his diabetic parents.
- **Pain Points:** Hates managing physical medical files; struggles to find time to visit clinics just to show test reports.
- **User Behaviour:** Mobile-first, prefers digital payments, relies heavily on reviews before booking.

### 2. Doctor Persona
- **Name:** Dr. Sneha Sharma (45)
- **Demographics:** Senior Dermatologist running an independent clinic in Mumbai.
- **Goals:** Maximize daily appointments, reduce patient no-shows, and offer online follow-ups to out-of-town patients.
- **Pain Points:** Existing software is clunky. Staff spends too much time answering phone calls for bookings.
- **User Behaviour:** Prefers a tablet/iPad for managing appointments, values data security and easy prescription generation.

### 3. Admin Persona
- **Name:** Priya Singh (30)
- **Demographics:** Platform Operations Manager at HealthSetu.
- **Goals:** Ensure all onboarded doctors are verified quickly and resolve payment disputes efficiently.
- **Pain Points:** Manually verifying doctor credentials; dealing with fraudulent reviews.
- **User Behaviour:** Desktop user, relies on dashboards, charts, and bulk-action tools.

---

## CHAPTER 4: USER JOURNEYS

### Flow Diagram: Patient Appointment Booking

```mermaid
journey
    title Patient Journey: Booking an Appointment
    section Discovery
      Search for Specialty: 5: Patient
      Filter by Availability & Rating: 4: Patient
      View Doctor Profile: 5: Patient
    section Booking
      Select Time Slot: 5: Patient
      Select Family Member: 4: Patient
      Pay Booking Fee: 4: Patient
    section Post-Booking
      Receive WhatsApp/App Notification: 5: Patient
      Upload Past Medical Records: 3: Patient
      Attend Virtual/Physical Consult: 5: Patient
```

### Alternate Path (Reschedule):
Patient realizes conflict -> Opens app -> Clicks "Reschedule" -> Selects new slot -> No extra payment required -> Doctor notified.

### Error Path (Payment Failure):
Patient attempts payment -> Razorpay fails -> Patient shown friendly error -> Appointment held for 10 mins -> Retry prompt -> Success.

---

## CHAPTER 5: FEATURE BREAKDOWN

| Feature | Description | Business Value | User Value | Dependencies |
| :--- | :--- | :--- | :--- | :--- |
| **OTP Login** | Mobile number based auth via SMS/WhatsApp | High security, low friction | No passwords to remember | SMS Gateway |
| **Family Profiles** | One master account for multiple dependents | Higher retention | Centralized care management | None |
| **Video Consult** | In-app WebRTC video calling | New revenue stream | Consult from anywhere | Agora SDK |
| **Doctor KYC** | Admin verification of medical license | Builds platform trust | Assured quality of care | Cloudflare R2 |
| **E-Prescription** | Digital prescription generation | Standardized format | No lost paper prescriptions | None |

---

## CHAPTER 6: SCREEN INVENTORY

### Patient App (Mobile)
1. **Onboarding:** Splash Screen, Phone Input, OTP Verification, Basic Profile Setup.
2. **Home:** Search Bar, Specialty Categories, Upcoming Appointments, Top Doctors.
3. **Search & Discovery:** Search Results, Filters (Distance, Fees, Gender), Doctor Details Profile.
4. **Booking Flow:** Select Slot, Select Patient (Self/Family), Payment Summary, Razorpay Gateway, Success Page.
5. **Consultation:** Chat Interface, Video Call Interface, Waiting Room.
6. **Records:** Documents List, Upload Modal, Prescription Viewer (PDF).
7. **Profile:** Manage Family Members, Settings, Help & Support.

### Doctor App (Mobile/Web)
1. **Onboarding:** Registration, KYC Document Upload, Profile Setup.
2. **Dashboard:** Today's Schedule, Revenue Summary, Pending Requests.
3. **Availability:** Calendar Grid, Block Dates, Setup Slot Durations.
4. **Consultation:** Active Queue, Patient History Panel, E-Prescription Builder.

### Admin Panel (Web)
1. **Dashboard:** Key Metrics (Total Users, Revenue, Active Appointments).
2. **Verifications:** Pending Doctor KYC list, Document Viewer, Approve/Reject Actions.
3. **Moderation:** Review Flagging, User Bans.

```mermaid
graph TD
    A[Patient App] --> B[Home Tab]
    A --> C[Appointments Tab]
    A --> D[Records Tab]
    A --> E[Profile Tab]
    B --> F[Search Doctors]
    F --> G[Doctor Profile]
    G --> H[Booking Flow]
```

---

## CHAPTER 7: NAVIGATION ARCHITECTURE

### Patient Navigation
- **Bottom Tabs:** Home | Appointments | Records | Profile
- **Global Actions:** Notifications (Bell Icon), Cart/Pending Payments.

### Doctor Navigation
- **Bottom Tabs (Mobile):** Schedule | Patients | Earnings | Profile
- **Side Nav (Tablet/Web):** Dashboard, Appointments, Patient Directory, Financials, Settings.

### Admin Navigation
- **Side Nav:** Dashboard, User Management, Doctor Verification, Financials, Support Tickets, System Logs.

---

## CHAPTER 8: DOMAIN MODELING

```mermaid
classDiagram
    class User {
        +UUID id
        +String phone
        +String role
        +login()
    }
    class FamilyMember {
        +UUID id
        +String name
        +String relation
        +Date dob
    }
    class Doctor {
        +UUID id
        +String specialty
        +Int consultation_fee
        +verify()
    }
    class Appointment {
        +UUID id
        +Date scheduled_time
        +Enum status
        +reschedule()
        +cancel()
    }
    class MedicalRecord {
        +UUID id
        +String file_url
        +String type
    }
    User "1" -- "*" FamilyMember : manages
    User "1" -- "*" Appointment : books
    Doctor "1" -- "*" Appointment : receives
    Appointment "1" -- "1" MedicalRecord : contains
```

---

## CHAPTER 9: DATABASE ARCHITECTURE

**Database:** PostgreSQL
**ORM:** Prisma / TypeORM (Suggested: Prisma for type-safety)

### ER Diagram

```mermaid
erDiagram
    USERS ||--o{ FAMILY_MEMBERS : "manages"
    USERS ||--o{ APPOINTMENTS : "books"
    USERS ||--o{ REVIEWS : "writes"
    DOCTORS ||--o{ DOCTOR_DOCUMENTS : "submits"
    DOCTORS ||--o{ DOCTOR_AVAILABILITY : "sets"
    DOCTORS ||--o{ APPOINTMENTS : "conducts"
    APPOINTMENTS ||--|| CONSULTATIONS : "has"
    APPOINTMENTS ||--|| PAYMENTS : "paid via"
    APPOINTMENTS ||--o{ MEDICAL_RECORDS : "references"
    CONSULTATIONS ||--o{ PRESCRIPTIONS : "generates"
    PRESCRIPTIONS ||--o{ PRESCRIPTION_ITEMS : "contains"
    USERS ||--o{ CHAT_CONVERSATIONS : "participates"
    DOCTORS ||--o{ CHAT_CONVERSATIONS : "participates"
    CHAT_CONVERSATIONS ||--o{ CHAT_MESSAGES : "contains"
```

### Key Table Definitions

**`users`**
- `id` (UUID, PK)
- `phone` (VARCHAR, Unique)
- `role` (Enum: PATIENT, DOCTOR, ADMIN)
- `created_at` (TIMESTAMP)

**`appointments`**
- `id` (UUID, PK)
- `patient_id` (UUID, FK to users)
- `family_member_id` (UUID, Nullable, FK to family_members)
- `doctor_id` (UUID, FK to doctors)
- `slot_time` (TIMESTAMP)
- `type` (Enum: IN_PERSON, VIDEO, CHAT)
- `status` (Enum: PENDING, CONFIRMED, COMPLETED, CANCELLED, NO_SHOW)

**`payments`**
- `id` (UUID, PK)
- `appointment_id` (UUID, FK)
- `razorpay_order_id` (VARCHAR)
- `amount` (DECIMAL)
- `status` (Enum: PENDING, SUCCESS, FAILED, REFUNDED)

### Strategies
- **Indexing:** B-Tree indexes on `phone`, `doctor_id`, `patient_id`. GIN indexes on JSONB fields if any. Geospatial (PostGIS) indexes for doctor search by location.
- **Soft Delete:** Use `deleted_at` timestamp. Queries filter `WHERE deleted_at IS NULL`.
- **Audit:** triggers logging to `audit_logs` table for sensitive actions (e.g., changing payment status, doctor approval).

---

## CHAPTER 10: BACKEND ARCHITECTURE

**Framework:** NestJS (Node.js) with TypeScript.

### Module Dependency Graph

```mermaid
graph TD
    AppModule --> AuthModule
    AppModule --> UsersModule
    AppModule --> DoctorsModule
    AppModule --> AppointmentsModule
    AppModule --> ChatModule
    AppModule --> PaymentModule
    AppointmentsModule --> PaymentModule
    AppointmentsModule --> NotificationModule
    ChatModule --> SocketModule
    VideoModule --> AgoraService
```

### Architecture Patterns
- **Controllers:** Handle HTTP routing and request validation (using `class-validator` DTOs).
- **Services:** Contain core business logic.
- **Repositories (Data Access Layer):** Handle database interactions.
- **Guards:** JWT Auth Guard, Roles Guard (RBAC).
- **Interceptors:** Request logging, response formatting.

---

## CHAPTER 11: API DESIGN

| Endpoint | Method | Description | Auth |
| :--- | :--- | :--- | :--- |
| `/auth/send-otp` | POST | Request OTP to phone | None |
| `/auth/verify-otp` | POST | Verify OTP, return JWT | None |
| `/doctors/search` | GET | Search doctors with filters | JWT |
| `/appointments` | POST | Create new appointment | JWT (Patient) |
| `/appointments/:id/cancel` | PATCH | Cancel appointment | JWT |
| `/payments/create-order` | POST | Generate Razorpay order | JWT |
| `/payments/webhook` | POST | Razorpay webhook callback | Signature |

---

## CHAPTER 12: MOBILE APP ARCHITECTURE

**Framework:** React Native Expo (TypeScript)

### Core Architecture
- **State Management:** 
  - **Redux Toolkit:** For global UI state (auth token, user profile, theme).
  - **TanStack Query (React Query):** For server state (fetching doctors, appointments, caching, infinite scrolling, auto-retries).
- **Navigation:** React Navigation (Stack + Bottom Tabs).
- **Folder Structure:**
  ```text
  /src
    /assets       # Images, fonts
    /components   # Reusable UI (Buttons, Cards)
    /features     # Feature slices (auth, appointments, chat)
    /hooks        # Custom React hooks
    /navigation   # Navigators
    /services     # API calls, Axios instances
    /store        # Redux store config
    /utils        # Helpers, constants
  ```

---

## CHAPTER 13: ADMIN PANEL ARCHITECTURE

**Framework:** React (Vite) + TypeScript + TailwindCSS / Material-UI

### Pages
- **Dashboard:** High-level metrics.
- **Doctor Verification:** Table of pending doctors -> Detail view with document images -> Approve/Reject buttons.
- **Appointments Monitoring:** Live grid of today's platform-wide appointments.

### Security
- Role-based UI rendering. If `role !== ADMIN`, redirect to unauthorized page.
- Short-lived JWTs with HttpOnly cookies for web security.

---

## CHAPTER 14: REAL-TIME CHAT ARCHITECTURE

**Tech:** Socket.io + Redis (for scaling across multiple Node instances).

```mermaid
sequenceDiagram
    participant Mobile as Patient App
    participant LB as Load Balancer
    participant Node as NestJS (Socket.io)
    participant Redis as Redis Pub/Sub
    participant DB as PostgreSQL
    
    Mobile->>Node: Emit 'send_message'
    Node->>DB: Save to 'chat_messages'
    Node->>Redis: Publish to channel
    Redis->>Node: Broadcast to Doctor Node
    Node->>Doctor App: Emit 'receive_message'
```

- **Read Receipts:** Emitted as `message_read` events, updating the DB `is_read` flag.

---

## CHAPTER 15: VIDEO CONSULTATION ARCHITECTURE

**Tech:** Agora.io

```mermaid
sequenceDiagram
    participant App as Mobile App
    participant Nest as NestJS Backend
    participant Agora as Agora Server
    
    App->>Nest: GET /video/token (appointmentId)
    Nest->>Nest: Validate Appointment Time
    Nest->>Agora: Generate RTC Token
    Nest-->>App: Return Channel + Token
    App->>Agora: Join Channel
    Agora-->>App: Stream established
```

---

## CHAPTER 16: FILE STORAGE ARCHITECTURE

**Tech:** Cloudflare R2 (S3 Compatible, Zero Egress Fees).

### Upload Flow (Signed URLs)
1. Mobile App requests upload URL from NestJS.
2. NestJS generates an AWS S3 Signed URL for Cloudflare R2.
3. Mobile App uploads file directly to R2 (bypassing backend server load).
4. Mobile App notifies NestJS upload is complete; NestJS saves file metadata to `medical_records` table.

---

## CHAPTER 17: NOTIFICATION ARCHITECTURE

**Tech:** Firebase Cloud Messaging (FCM) + BullMQ (Redis Queues).

- **Categories:** Transactional (Booking confirmed), Reminders (Consultation in 15 mins), Marketing.
- **Retry Strategy:** BullMQ handles exponential backoff if FCM delivery fails.
- **Flow:** NestJS Service -> BullMQ Queue -> Worker -> FCM API -> Mobile Device.

---

## CHAPTER 18: PAYMENT ARCHITECTURE

**Tech:** Razorpay

```mermaid
sequenceDiagram
    participant App as Mobile App
    participant API as Backend
    participant RP as Razorpay
    
    App->>API: Checkout
    API->>RP: Orders API
    RP-->>API: order_id
    API-->>App: order_id
    App->>RP: User enters card/UPI
    RP-->>App: payment_id, signature
    App->>API: Verify Payment
    API->>API: Check crypto signature
    API->>DB: Update Status
    API-->>App: Success
```
- **Failure Recovery:** Webhooks (`payment.captured`, `payment.failed`) act as the source of truth to reconcile dropped mobile connections.

---

## CHAPTER 19: SECURITY ARCHITECTURE

- **Authentication:** JWT Access Tokens (15 min expiry) + Refresh Tokens (7 days expiry, stored hashed in DB, HTTPOnly on Web).
- **RBAC:** Strictly enforced on NestJS controller endpoints using `@Roles('ADMIN')`.
- **Rate Limiting:** `ThrottlerModule` in NestJS to prevent API abuse (e.g., max 5 OTP requests per IP per minute).
- **Data Protection:** Medical records stored in private R2 buckets, accessed strictly via short-lived signed URLs.
- **Encryption:** Passwords (if any) hashed using Argon2.

---

## CHAPTER 20: SCALABILITY PLAN

- **1,000 Users (Current MVP):** Single Docker container for NestJS, Managed PostgreSQL (e.g., Supabase/DigitalOcean), single Redis instance.
- **10,000 Users:** Horizontal scaling of NestJS behind a Load Balancer. Redis cluster for Socket.io adapter. Read-replicas for PostgreSQL.
- **100,000 Users:** Microservices extraction (e.g., Chat and Video as separate services), Kubernetes deployment, Database Sharding / Partitioning by regions.

---

## CHAPTER 21: DEVOPS ARCHITECTURE

- **Infrastructure:** DigitalOcean App Platform or Railway for zero-devops container deployment.
- **Containers:** Multi-stage Dockerfiles for NestJS and React Admin.
- **CI/CD:** GitHub Actions.
  - *On Push to Main:* Run ESLint, Jest tests.
  - *On Tag:* Build Docker image, push to registry, trigger Railway webhook to deploy.
- **Monitoring:** Sentry for error tracking, Prometheus/Grafana for metrics (Future).
- **Backups:** Automated daily snapshots of PostgreSQL database with 30-day retention.

---

## CHAPTER 22: MVP EXECUTION ROADMAP

| Phase | Description | Deliverables | Est. Effort |
| :--- | :--- | :--- | :--- |
| **1.0 Design** | UI/UX Prototyping | Figma Mockups for all 3 apps | 2 Weeks |
| **1.1 DB Design** | Prisma Schema Setup | Migration scripts, Seed data | 3 Days |
| **1.2 Auth** | OTP System, JWT | Auth APIs, App Login Screens | 1 Week |
| **1.3 Profiles** | Patient & Doctor setup | CRUD APIs, KYC Upload flow | 1 Week |
| **1.4 Search** | Doctor directory | Filtering API, Mobile UI | 1 Week |
| **1.5 Booking** | Appointment slots | Slot generation logic, Booking API | 2 Weeks |
| **1.6 Payments** | Razorpay SDK & Webhooks | Checkout flow, DB Reconciliation | 1 Week |
| **1.7 Chat/Video** | Real-time comms | Socket.io server, Agora SDK config | 2 Weeks |
| **1.8 Admin** | Moderation Panel | React Dashboard, Approval flows | 1.5 Weeks |
| **1.9 QA & Launch**| Testing | Bug fixes, App Store Submissions | 2 Weeks |

**Total Estimated MVP Timeline:** ~12-14 Weeks
