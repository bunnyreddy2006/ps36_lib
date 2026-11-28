# Campus Student Management System - Microservices Backend

A simple, modular, and easy-to-understand **Spring Boot Microservices Backend** built for the **Service-Oriented Architecture (SOA) and Microservices** college course.

---

## 📐 System Architecture Overview

```mermaid
flowchart TD
    Client[Client / Postman / Frontend] -->|1. POST /auth/login| Gateway[API Gateway :8080]
    Client -->|2. HTTP Request + Bearer Token| Gateway
    
    Gateway -->|Discovers Services| Eureka[Eureka Server :8761]
    StudentSvc[Student Service :8081] -->|Register| Eureka
    CourseSvc[Course Service :8082] -->|Register| Eureka
    BookSvc[Book Service :8092] -->|Register| Eureka
    Gateway -->|Register| Eureka

    Gateway -->|Route /students/**| StudentSvc
    Gateway -->|Route /courses/**| CourseSvc
    Gateway -->|Route /api/v1/**| BookSvc

    StudentSvc -->|JDBC| StudentDB[(H2 Database: studentdb)]
    CourseSvc -->|JDBC| CourseDB[(H2 Database: coursedb)]
    BookSvc -->|JDBC| BookDB[(PostgreSQL: booksphere_books)]
```

---

## 📂 Project Structure

```
campus-microservices/
│
├── eureka-server/           # Service Discovery Server (Port 8761)
├── api-gateway/             # Spring Cloud Gateway + Security + JWT (Port 8080)
├── student-service/         # Student Microservice + H2 JPA + Tests (Port 8081)
├── course-service/          # Course Microservice + H2 JPA + Tests (Port 8082)
├── booksphere-book-service/ # Book, Borrow & Fine Microservice + PostgreSQL (Port 8092)
├── .github/
│   └── workflows/
│       └── build.yml        # GitHub Actions CI Workflow
└── README.md                # Comprehensive Syllabus & Project Documentation
```

---

## 📚 Syllabus & Theoretical Concepts

### 🎓 CO-1: Service-Oriented Architecture (SOA) Fundamentals

#### Core SOA Concepts
1. **Services**: Reusable, self-contained business functionalities published over network interfaces.
2. **Service Contracts**: Defines the API interface, inputs, outputs, and protocols (e.g., JSON schemas or OpenAPI specs).
3. **Endpoints**: Unique network addresses (URLs) where services are accessible (e.g., `http://localhost:8080/students`).
4. **REST APIs**: Lightweight, stateless communication using standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`).
5. **Service Communication**: Synchronous request-response over HTTP/REST between services via Gateway routing.
6. **Governance**: Common naming conventions, error structures, and centralized routing at the API Gateway.

#### REST vs SOAP
| Feature | REST (Representational State Transfer) | SOAP (Simple Object Access Protocol) |
| :--- | :--- | :--- |
| **Protocol** | Architectural style (HTTP/HTTPS) | Strict XML-based protocol (HTTP, SMTP, TCP) |
| **Data Format** | JSON (lightweight), XML, HTML, Plain Text | Strictly XML |
| **Performance** | Fast, lightweight, minimal overhead | Slower due to heavy XML parsing |
| **Statefulness** | Stateless | Can be stateful or stateless |
| **Standards** | Flexible, relies on HTTP standards | Built-in WS-Security, WS-Addressing standards |
| **Use Case** | Modern Web, Mobile, and Microservices | Legacy Enterprise & Financial Banking Systems |

#### SOA vs Microservices
| Aspect | SOA (Service-Oriented Architecture) | Microservices |
| :--- | :--- | :--- |
| **Scope** | Enterprise-wide integration | Application-scoped modular decomposition |
| **Architecture** | Centered around Enterprise Service Bus (ESB) | Independent services communicating directly or via Gateway |
| **Data Storage** | Shared Enterprise Monolithic Database | Database-per-Service (Isolated data storage) |
| **Deployment** | Services often deployed together | Independent deployment of each microservice |
| **Coupling** | Monolithic shared resources | Highly decoupled, fine-grained services |

#### Service Orchestration vs Choreography
- **Orchestration (Centralized)**: A central controller/orchestrator directs the interaction between services step-by-step (like a conductor leading an orchestra).
- **Choreography (Decentralized)**: Services independently react to events published by other services without a central coordinator (like dancers performing their routines based on music cues).

#### Event-Driven Architecture & Apache Kafka (Conceptual)
Event-Driven Architecture (EDA) decouples producers and consumers using async event streams.
- **Producer**: Generates events when state changes (e.g., `StudentRegisteredEvent`).
- **Kafka Broker**: Stores event logs in **Topics** divided into **Partitions** for horizontal scaling.
- **Consumer Group**: Multiple instances of microservices subscribe to topics and process incoming messages asynchronously.

---

### 🔐 CO-2: Microservice Security & JWT Authentication

#### Security Overview
- **Authentication**: Verifying *who* the user is (e.g., logging in with `admin/admin123`).
- **Authorization**: Verifying *what* the user is allowed to do (e.g., `ADMIN` can create/delete; `USER` can only view).

#### JWT Token Flow
1. User logs in via `POST http://localhost:8080/auth/login`.
2. Gateway authenticates user and generates a signed **JSON Web Token (JWT)** containing claims (`username`, `role`, `exp`).
3. User passes token in subsequent request headers: `Authorization: Bearer <token>`.
4. Gateway `JwtAuthenticationFilter` validates token signature and enforces **Role-Based Access Control (RBAC)**.

#### Sample Credentials
- **Admin User**: `username: admin`, `password: admin123` (Role: `ADMIN` - Full CRUD)
- **Standard User**: `username: user`, `password: user123` (Role: `USER` - Read-only `GET` access)

#### TLS/SSL Concepts
- **TLS (Transport Layer Security)** encrypts HTTP traffic in transit (`HTTPS`), preventing eavesdropping and tampering.
- In microservices, **mTLS (Mutual TLS)** can be used for secure service-to-service communication.

#### Common Microservice Security Threats & Mitigation
1. **Man-in-the-Middle (MITM)**: Mitigated using TLS/HTTPS encryption.
2. **Token Hijacking**: Mitigated using short-lived JWT tokens and secure HTTP headers.
3. **Broken Object Level Authorization**: Mitigated by validating role claims at the Gateway for every write operation (`POST`, `PUT`, `DELETE`).
4. **SQL Injection**: Mitigated using Spring Data JPA parameterized queries.

---

### 🔍 CO-3: Service Discovery & Database-per-Service

#### Eureka Service Discovery
- **Eureka Server (`eureka-server` on port 8761)** acts as a dynamic service registry.
- Microservices (`student-service`, `course-service`, `api-gateway`) register themselves as **Eureka Clients**.
- The API Gateway uses service discovery names (`lb://STUDENT-SERVICE`, `lb://COURSE-SERVICE`) to route traffic dynamically without hardcoded IP addresses.

#### Database-per-Service Pattern
Each microservice owns its private database to ensure loose coupling and independent scalability:
- **Student Service**: Connects to in-memory H2 database `jdbc:h2:mem:studentdb`.
- **Course Service**: Connects to in-memory H2 database `jdbc:h2:mem:coursedb`.

---

### 🧪 CO-4: Automated Testing

The project implements the software testing pyramid:
1. **Unit Test (`StudentServiceTest.java`)**: Tests business logic using **JUnit 5** and **Mockito** (`@ExtendWith(MockitoExtension.class)`).
2. **Controller Test (`StudentControllerTest.java`)**: Tests REST controllers in isolation using **`@WebMvcTest`** and **`MockMvc`**.
3. **Repository Test (`StudentRepositoryTest.java`)**: Tests database operations using **`@DataJpaTest`** with H2.
4. **Integration Test (`StudentServiceApplicationTests.java`)**: Tests full Spring Application context loading using **`@SpringBootTest`**.

---

## 📊 Agile Documentation

### User Stories
- **US-01**: As an **Admin**, I want to add new students so that campus records are kept up to date.
- **US-02**: As a **User**, I want to view the list of students so that I can look up student info.
- **US-03**: As an **Admin**, I want to update and delete course records so that course offerings stay accurate.

### 2-Sprint Plan
- **Sprint 1 (Core Services & Data Layer)**:
  - Setup multi-module Maven structure.
  - Implement `student-service` REST CRUD with H2 JPA.
  - Implement `course-service` REST CRUD with H2 JPA.
- **Sprint 2 (Infrastructure, Security & Quality)**:
  - Setup `eureka-server` for service discovery.
  - Setup `api-gateway` with Spring Cloud Gateway.
  - Implement Spring Security & JWT Token authentication with RBAC.
  - Add JUnit 5, Mockito, DataJpaTest unit/integration tests.
  - Configure GitHub Actions CI workflow.

### Sample Jira Tasks
| Task Key | Summary | Story Points | Assignee | Status |
| :--- | :--- | :--- | :--- | :--- |
| **CAMPUS-101** | Create `student-service` entity, repository, and CRUD APIs | 5 | Dev A | Done |
| **CAMPUS-102** | Create `course-service` entity, repository, and CRUD APIs | 5 | Dev B | Done |
| **CAMPUS-103** | Configure Eureka Discovery Server & Client registrations | 3 | Dev A | Done |
| **CAMPUS-104** | Build API Gateway with JWT Auth & RBAC filters | 8 | Dev C | Done |
| **CAMPUS-105** | Write unit, controller, and repository tests | 5 | Dev B | Done |

### Daily Stand-up Example
- **Yesterday**: Created `StudentController` and connected to H2 `studentdb`.
- **Today**: Writing unit tests using Mockito and `@WebMvcTest`.
- **Blockers**: None.

### Sprint Review & Retrospective
- **Sprint Review**: Demonstrated Eureka Dashboard listing registered services, JWT login returning token, and Gateway routing `/students` and `/courses` based on roles.
- **Sprint Retrospective**:
  - *What went well*: Eureka service discovery and Gateway setup worked seamlessly.
  - *What could be improved*: JWT claims parsing needed clearer error messaging for expired tokens.
  - *Action Items*: Add custom 401/403 JSON responses in Gateway filters.

---

## 🚀 How to Run the Project Locally

### Prerequisites
- **Java 17 or Java 21** installed (`java -version`)
- **Maven** installed (`mvn -version`) or run through IDE (IntelliJ IDEA / VS Code)

---

### Step 1: Build the Project
Open terminal in `campus-microservices/` directory and build all modules:

```bash
mvn clean install
```

---

### Step 2: Start Services in Order

> [!NOTE]
> Open 4 separate terminal windows (or run configurations in IntelliJ / VS Code):

#### 1. Start Eureka Server (Port 8761)
```bash
cd eureka-server
mvn spring-boot:run
```
*Verify Eureka Dashboard*: Open browser at `http://localhost:8761`.

#### 2. Start Student Service (Port 8081)
```bash
cd student-service
mvn spring-boot:run
```

#### 3. Start Course Service (Port 8082)
```bash
cd course-service
mvn spring-boot:run
```

#### 4. Start API Gateway (Port 8080)
```bash
cd api-gateway
mvn spring-boot:run
```

#### 5. Start Book Service (Port 8092)
```bash
cd booksphere-book-service
mvn spring-boot:run
```

---

## 🧪 Testing the APIs via cURL / Postman

### 1. Login as ADMIN
```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\": \"admin\", \"password\": \"admin123\"}"
```
**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "type": "Bearer",
  "username": "admin",
  "role": "ADMIN"
}
```

---

### 2. Login as USER
```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\": \"user\", \"password\": \"user123\"}"
```

---

### 3. Add Student (Requires ADMIN Token)
```bash
curl -X POST http://localhost:8080/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <ADMIN_TOKEN>" \
  -d "{\"name\": \"John Doe\", \"email\": \"john@example.com\", \"department\": \"Computer Science\"}"
```

---

### 4. Get All Students (USER or ADMIN Token)
```bash
curl -X GET http://localhost:8080/students \
  -H "Authorization: Bearer <USER_TOKEN>"
```

---

### 5. Add Course (Requires ADMIN Token)
```bash
curl -X POST http://localhost:8080/courses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <ADMIN_TOKEN>" \
  -d "{\"name\": \"SOA and Microservices\", \"credits\": 4}"
```

---

### 6. Get All Courses (USER or ADMIN Token)
```bash
curl -X GET http://localhost:8080/courses \
  -H "Authorization: Bearer <USER_TOKEN>"
```

---

### 7. Test Role-Based Authorization Security (RBAC Failure)
Try adding a student using the `USER_TOKEN`:
```bash
curl -X POST http://localhost:8080/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <USER_TOKEN>" \
  -d "{\"name\": \"Hack Attempt\", \"email\": \"hack@example.com\", \"department\": \"IT\"}"
```
**Expected HTTP Response**: `403 Forbidden` (Forbidden: ADMIN role required for write operations).

---

## 🛠 Running Automated Tests
Run unit, repository, and controller tests across all services:
```bash
mvn test
```
