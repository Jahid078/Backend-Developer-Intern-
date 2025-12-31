# Backend Developer Intern Project

A Scalable REST API with Authentication & Role-Based Access, and a React frontend.

## Features
- **Backend**: Node.js, Express, MongoDB
- **Frontend**: React, Vite
- **Auth**: JWT, bcrypt, Role-Based Access (User/Admin)
- **Docs**: Swagger API Documentation

## Prerequisites
- Node.js (v14+)
- MongoDB (Running locally on default port 27017 or update .env)

## Setup & Run

### 1. Backend
```bash
cd backend
npm install
npm run dev
```
Server runs on `http://localhost:5000`.
Swagger Docs: `http://localhost:5000/api-docs`

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## Functionality
1. **Register**: Create an account (default role: user). To create an admin, use `role: admin` in registration (for demo purposes).
2. **Login**: Get access to Dashboard.
3. **Dashboard**:
    - View Tasks (User sees own, Admin sees all).
    - Create/Update/Delete Tasks.

## API Documentation
Access Swagger UI at `http://localhost:5000/api-docs` after starting the backend.
