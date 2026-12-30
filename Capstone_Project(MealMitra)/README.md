# MealMitra – Online Food Ordering and Delivery System

## Project Overview
MealMitra is a full-stack online food ordering and delivery application. Customers can browse restaurants, view menus, add food items to their cart, place orders, make demo payments and track deliveries.

The application also includes Budget Planner and MealShare as additional features.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Java 21
- Spring Boot
- Spring Boot Microservices
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- REST APIs
- MySQL
- Apache Kafka
- Netflix Eureka Service Discovery
- Spring Cloud API Gateway
- Swagger / OpenAPI
- JUnit and Mockito

## Project Structure

- `frontend/` – React frontend application
- `backend/auth-service/` – Registration, login and JWT authentication
- `backend/restaurant-service/` – Restaurant management and reviews
- `backend/menu-service/` – Menu management
- `backend/order-service/` – Order processing and Kafka event publishing
- `backend/payment-service/` – Payment processing
- `backend/delivery-service/` – Delivery assignment and status tracking
- `backend/notification-service/` – Kafka-based order notifications
- `backend/api-gateway/` – API Gateway
- `backend/discovery-server/` – Eureka Service Discovery
- `Submission_Screenshots/` – Project screenshots and testing evidence

## Main Features

- Customer registration and login
- JWT-based authentication
- Restaurant browsing
- Menu browsing
- Cart and checkout
- Order placement
- Demo online payment and Cash on Delivery
- Delivery assignment and tracking
- Restaurant reviews and ratings
- Budget Planner
- MealShare
- Microservice communication using Kafka
- Service registration and discovery using Eureka

## Prerequisites

- Java JDK 21
- Node.js and npm
- MySQL 8
- Apache Kafka
- Windows PowerShell

## Running the Application

1. Start MySQL and make sure the `mealmitra` database is configured.
2. Start the Kafka broker on `localhost:9092`.
3. Configure the database password and JWT secret using environment variables.
4. Open the main project folder in PowerShell.
5. Run:

```powershell
.\start-all.ps1
```

6. Open the frontend at `http://localhost:5173`.

The startup script launches the backend microservices and frontend in separate PowerShell windows.

To stop the application, run:

```powershell
.\stop-all.ps1
```

## Service URLs

| Component | URL |
|---|---|
| Frontend | http://localhost:5173 |
| API Gateway | http://localhost:8080 |
| Auth Service | http://localhost:8081 |
| Restaurant Service | http://localhost:8082 |
| Menu Service | http://localhost:8083 |
| Order Service | http://localhost:8084 |
| Payment Service | http://localhost:8085 |
| Notification Service | http://localhost:8086 |
| Delivery Service | http://localhost:8087 |
| Eureka Dashboard | http://localhost:8761 |

Swagger documentation is available at `/swagger-ui/index.html` on services where Swagger is configured.

## Testing

Backend unit tests are written using JUnit and Mockito. Screenshots of the application, Eureka dashboard, Swagger documentation, test results and frontend build are included in `Submission_Screenshots/`.

## Notes

- Database credentials and JWT signing secrets must be configured locally and should never be committed to a public repository.
- The online payment feature uses demo payment functionality.
- MySQL and Kafka must be running before starting the application.
