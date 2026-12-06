# Marriage Hall Booking Management System

Spring Boot REST API (4 layers) + Bootstrap 5 / Vanilla JavaScript frontend.
Database: **H2 (embedded, file based)** - no MySQL installation needed.

## Requirements
- JDK 17 or newer
- Maven 3.8+ (or open the folder in IntelliJ IDEA / Eclipse / VS Code / STS and run `MarriageHallApplication`)

## Run
```bash
mvn spring-boot:run
```
Open http://localhost:8080 for the UI.
Data is stored in `./data/hallbooking.mv.db` and survives restarts.
Five sample bookings are inserted on the first run only.

H2 console (to take database screenshots): http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:file:./data/hallbooking`
- User: `sa`, Password: (empty)
- Query: `SELECT * FROM MarriageHallBookings;`

## Architecture
| Layer | Package / file |
|-------|----------------|
| 4. Database | H2 table `MarriageHallBookings` (created by JPA from the entity) |
| 3. Persistence | `entity/MarriageHallBooking`, `repository/MarriageHallRepository` |
| 2. Business logic | `service/MarriageHallService`, `service/MarriageHallServiceImpl` |
| 1. Presentation | `controller/MarriageHallController`, `dto/HallBookingDTO`, `static/` UI |

Also: `exception/GlobalExceptionHandler` (JSON errors), `config/DataLoader` (sample data).

## Table: MarriageHallBookings
| Column | Type |
|--------|------|
| BookingID | INT, PK, AUTO_INCREMENT |
| CustomerName | VARCHAR(100), NOT NULL |
| HallName | VARCHAR(100), NOT NULL |
| EventDate | DATE, NOT NULL |
| HallCapacity | INT, NOT NULL |
| RentAmount | DECIMAL(10,2), NOT NULL |
| BookingStatus | VARCHAR(20), NOT NULL |

## Validation rules
- Event date must be in the future
- Hall capacity must be greater than 50
- Rent amount must be greater than 0
- Status must be CONFIRMED, PENDING or CANCELLED
- Double booking: the same hall cannot have two non-cancelled bookings on the same date

## REST API
Base path: `/api/v1/hall-bookings`

| Operation | HTTP | Path | Input | Output | Status |
|-----------|------|------|-------|--------|--------|
| HallBookAdd | POST | `/api/v1/hall-bookings` | Body: HallBookingDTO | HallBookingDTO | 201 |
| HallBookDisplay | GET | `/api/v1/hall-bookings` | none | List<HallBookingDTO> | 200 |
| HallBookGetId | GET | `/api/v1/hall-bookings/{id}` | Path: id | HallBookingDTO | 200 |
| HallBookUpdate | PUT | `/api/v1/hall-bookings/{id}` | Path: id, Body: DTO | HallBookingDTO | 200 |
| HallBookCancel | DELETE | `/api/v1/hall-bookings/{id}` | Path: id | none | 204 |
| Rep: Dates | GET | `/api/v1/hall-bookings/reports/dates` | `start`, `end` (yyyy-MM-dd) | List<HallBookingDTO> | 200 |
| Rep: Capacity | GET | `/api/v1/hall-bookings/reports/capacity` | `minCapacity` | List<HallBookingDTO> | 200 |
| Rep: Status | GET | `/api/v1/hall-bookings/reports/status` | `status` | List<HallBookingDTO> | 200 |

Error codes: 400 validation / bad input, 404 booking not found, 409 double booking.

### Example calls
```bash
curl -X POST http://localhost:8080/api/v1/hall-bookings -H "Content-Type: application/json" \
  -d '{"customerName":"Kiran Hegde","hallName":"Lotus Garden Hall","eventDate":"2027-03-14","hallCapacity":150,"rentAmount":45000,"bookingStatus":"CONFIRMED"}'

curl http://localhost:8080/api/v1/hall-bookings
curl "http://localhost:8080/api/v1/hall-bookings/reports/capacity?minCapacity=300"
curl "http://localhost:8080/api/v1/hall-bookings/reports/status?status=pending"
curl -X DELETE http://localhost:8080/api/v1/hall-bookings/1 -i
```

## Git
```bash
git init
git add .
git commit -m "Marriage hall booking: Spring Boot API with H2 and Bootstrap UI"
```
---

## Project Output Screenshots

### 1. Dashboard
![Dashboard](screenshots/dashboard.png)

### 2. Add Booking
![Add Booking](screenshots/add-booking.png)

### 3. Booking Reports
![Booking Reports](screenshots/booking-reports.png)

### 4a. Successful Booking
![Successful Booking](screenshots/successful-booking.png)


DEPLOYMENT LINK : https://marriage-hall-booking-production-629771a9.up.railway.app
