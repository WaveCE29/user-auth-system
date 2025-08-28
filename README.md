# 🔐 User Authentication System

A full-stack user authentication system with registration, login, and JWT-based authentication built with **Golang Fiber** backend and **Vue.js** frontend.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Testing](#-testing)
- [Screenshots](#-screenshots)
- [License](#-license)

## ✨ Features

### Frontend Features

- Login form with username/password authentication
- User registration with password confirmation
- Dashboard displaying user profile and JWT token information
- Responsive design with modern UI
- Form validation and error handling
- Protected route navigation
- State management with Pinia

### Backend Features

- RESTful API with Golang Fiber
- JWT token-based authentication
- Password hashing with bcrypt
- SQLite database with GORM ORM
- Input validation and sanitization
- CORS support
- Comprehensive error handling
- Health check endpoint

## 🛠 Tech Stack

### Backend

- **Framework**: Golang Fiber v2
- **Database**: SQLite with GORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Validation**: Custom validation middleware

### Frontend

- **Framework**: Vue.js 3 (Composition API)
- **Routing**: Vue Router 4
- **State Management**: Pinia
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Styling**: Vanilla CSS with modern design

### Database

- **Primary**: SQLite (development)
- **ORM**: GORM
- **Schema**: Auto-migration enabled

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Go** 1.19 or higher
- **Node.js** 16.0 or higher
- **npm** or **yarn**
- **Git**

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/WaveCE29/user-auth-system.git
cd user-auth-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Initialize Go module (if not already done)
go mod init user-auth-system

# Install dependencies
go mod tidy

# Download required packages
go get github.com/gofiber/fiber/v2
go get github.com/gofiber/jwt/v3
go get github.com/golang-jwt/jwt/v4
go get golang.org/x/crypto
go get gorm.io/driver/sqlite
go get gorm.io/gorm
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Install additional packages
npm install axios pinia vue-router
```

### 4. Environment Configuration

Create a `.env` file in the backend directory:

```bash
# backend/.env
PORT=8080
DATABASE_URL=database.db
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

## 🎯 Usage

### Running the Application

#### 1. Start Backend Server
```bash
# From backend directory
go run cmd/server/main.go
```
The backend will be available at `http://localhost:8080`

#### 2. Start Frontend Development Server
```bash
# From frontend directory
npm run dev
```
The frontend will be available at `http://localhost:3000`

### Accessing the Application

1. Open your browser and navigate to `http://localhost:3000`
2. You'll see the login page
3. Click "สมัครสมาชิก" to register a new user 
4. Fill in the registration form with:
   - Username (minimum 3 characters)
   - Password (minimum 6 characters)
   - Confirm Password (must match password)
5. After successful registration, you'll be redirected to the login page
6. Login with your credentials
7. Access the dashboard to view your profile and JWT token

## 📚 API Documentation

### Base URL
```
http://localhost:8080/api
```

### Endpoints

#### Health Check
```http
GET /api/health
```

#### Authentication Endpoints

##### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "string",
  "password": "string",
  "confirm_password": "string"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "username": "string"
}
```

##### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "token": "jwt_token_string",
  "username": "string",
  "message": "Login successful"
}
```

##### Get User Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "username": "string",
  "id": 1,
  "created_at": "2025-01-XX..."
}
```

### Error Responses

All error responses follow this format:
```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid credentials/token)
- `409`: Conflict (username already exists)
- `500`: Internal Server Error


## 🧪 Testing

### Using HTTP Test File

The project includes a comprehensive HTTP test file (`api-tests.http`) for testing all API endpoints.

#### With VS Code REST Client Extension:
1. Install the "REST Client" extension
2. Open `backend/api-tests.http`
3. Click "Send Request" above each test

#### Manual Testing Steps

1. **Health Check**: Verify server is running
2. **User Registration**: Create a new user account
3. **User Login**: Authenticate and receive JWT token
4. **Profile Access**: Use JWT token to access protected route
5. **Error Cases**: Test validation and error handling

### Test Cases Covered

- ✅ Successful user registration
- ✅ Password confirmation validation
- ✅ Username uniqueness check
- ✅ Successful user login
- ✅ Invalid credentials handling
- ✅ JWT token generation and validation
- ✅ Protected route access
- ✅ Input validation and sanitization

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `8080` |
| `DATABASE_URL` | SQLite database file path | `database.db` |
| `JWT_SECRET` | Secret key for JWT signing | `your-secret-key-change-in-production` |

### Database Schema

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL,
    deleted_at DATETIME
);
```

## 🚀 Production Deployment

### Backend Deployment
1. Build the Go application:
```bash
go build -o main cmd/server/main.go
```

2. Set production environment variables
3. Use a production database (PostgreSQL/MySQL)
4. Enable HTTPS
5. Configure proper CORS settings

### Frontend Deployment
1. Build for production:
```bash
npm run build
```

2. Deploy the `dist` folder to a web server
3. Configure proper API base URL
4. Set up HTTPS

## 📸 Screenshots

### IT 02-1: Login Page

- Username and password input fields
- "ลงชื่อเข้าใช้งาน" (Login) button
- "สมัครสมาชิก" (Register) button
- Thai language interface

### IT 02-2: Registration Page

- Username input field
- Password input field (masked with *)
- Confirm Password input field (masked with *)
- Password matching validation
- "สมัครสมาชิก" (Register) button
- Back to login button

### IT 02-3: User Dashboard

- Welcome message with username
- User profile information
- JWT token display (truncated for security)
- Token expiration information
- Logout functionality

## 🐛 Troubleshooting

### Common Issues

#### Backend Issues

- **Port already in use**: Change the PORT in `.env` file
- **Database connection error**: Check file permissions for SQLite
- **JWT secret error**: Ensure JWT_SECRET is set in environment

#### Frontend Issues

- **API connection failed**: Verify backend is running on correct port
- **CORS errors**: Check CORS configuration in backend
- **Build errors**: Ensure all dependencies are installed

#### Authentication Issues

- **Token expired**: Tokens expire after 24 hours, login again
- **Invalid credentials**: Check username/password combination
- **Protected route access**: Ensure valid JWT token is provided

### Debug Mode

To run with debug information:

```bash
# Backend with verbose logging
go run cmd/server/main.go

# Frontend with debug info
npm run dev -- --debug
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
