# Employee Management System

Full-stack application with Spring Boot Backend and React Frontend.

## Quick Start

### Backend
1.  Navigate to `ems-backend`.
2.  Run with Maven:
    ```bash
    mvn spring-boot:run
    ```
    (Ensure MySQL is running on port 3306 and database `emsdb` exists).

### Frontend
1.  Navigate to `ems-frontend`.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run application:
    ```bash
    npm run dev
    ```
    Open `http://localhost:5173`.

## Features
-   CRUD for Employees
-   Department selection (data.sql provided for initial department data)
