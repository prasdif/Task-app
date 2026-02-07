# Task Manager Application (Full Stack MERN)

A robust Task Management System with Role-Based Access Control (RBAC), JWT Authentication, and a modern React Frontend.

## Features
- **Authentication**: Secure Login and Registration with JWT and Password Hashing (Bcrypt).
- **Role-Based Access Control (RBAC)**:
  - **Admin**: Can manage all tasks.
  - **User**: Can only manage their own tasks.
- **CRUD Operations**: Create, Read, Update, Delete tasks with real-time updates.
- **API Documentation**: Swagger UI integration.
- **Scalability**: Designed with modular architecture and scalability in mind (see `SCALABILITY.md`).

## Prerequisites
- **Node.js**: v14+ (LTS recommended)
- **MongoDB**: Installed and running locally (or provide connection string).

## Project Setup

### 1. Backend Setup
1. Navigate to the project root:
   ```bash
   cd backend-assignment
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory (already provided):
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/backend-assignment
   JWT_SECRET=supersecretkey
   ```
4. Start the backend server:
   - Development Mode:
     ```bash
     npm run dev
     ```
   - Production Mode:
     ```bash
     npm start
     ```
   Server will run at `http://localhost:5000`.
   Swagger Docs available at `http://localhost:5000/api-docs`.

### 2. Frontend Setup
1.Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Access the app at `http://localhost:5173`.

## API Endpoints (Swagger)
- **POST /api/v1/auth/register**: Register a new user.
- **POST /api/v1/auth/login**: Login and receive JWT.
- **GET /api/v1/tasks**: Get all tasks (Role-based visibility).
- **POST /api/v1/tasks**: Create a new task.
- **PUT /api/v1/tasks/:id**: Update a task (Owner/Admin).
- **DELETE /api/v1/tasks/:id**: Delete a task (Owner/Admin).

## Structure
```
/backend-assignment
│
├── /src             # Backend Source Code
│   ├── /config      # DB Config
│   ├── /controllers # API Logic
│   ├── /middleware  # Auth & RBAC
│   ├── /models      # Mongoose Models
│   ├── /routes      # API Routes
│   └── app.js       # Entry Point
│
├── /frontend        # React Frontend Source Code
│   ├── /src/pages   # Page Components
│   ├── /src/components # UI Components
│   └── /services    # API Calls
│
├── SCALABILITY.md   # Scaling Strategy
└── README.md        # This file
```
