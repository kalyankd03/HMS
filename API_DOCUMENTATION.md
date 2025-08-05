# HMS API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### 1. Health Check

**GET** `/health`

Check if the server is running.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### 2. User Registration

**POST** `/api/auth/register`

Register a new user with email and password.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "securepassword123",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "john.doe@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response (400):**
```json
{
  "error": "User with this email already exists"
}
```

---

### 3. User Login

**POST** `/api/auth/login`

Login with email and password.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "john.doe@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "role": "user",
    "avatar_url": null
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response (401):**
```json
{
  "error": "Invalid credentials"
}
```

---

### 4. Google OAuth Login

**POST** `/api/auth/google`

Login or register using Google OAuth.

**Request Body:**
```json
{
  "idToken": "google_id_token_from_client"
}
```

**Response (200):**
```json
{
  "message": "Google login successful",
  "user": {
    "id": 2,
    "email": "jane.smith@gmail.com",
    "first_name": "Jane",
    "last_name": "Smith",
    "role": "user",
    "avatar_url": "https://lh3.googleusercontent.com/..."
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 5. Get User Profile

**GET** `/api/auth/profile`

Get current user's profile information.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200):**
```json
{
  "user": {
    "id": 1,
    "email": "john.doe@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "role": "user",
    "avatar_url": null,
    "email_verified": false,
    "created_at": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Access denied. No token provided."
}
```

---

### 6. Update Password

**PUT** `/api/auth/password`

Update user's password.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword456"
}
```

**Response (200):**
```json
{
  "message": "Password updated successfully"
}
```

**Error Response (400):**
```json
{
  "error": "Current password is incorrect"
}
```

---

## Testing with cURL

### Register a new user:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "first_name": "Test",
    "last_name": "User"
  }'
```

### Login:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get profile (replace TOKEN with actual JWT):
```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer TOKEN"
```

### Logout (replace TOKEN with actual JWT):
```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -H "Authorization: Bearer TOKEN"
```

### Logout (client-side):
```bash
curl -X POST http://localhost:3000/api/auth/logout-client
```

---

## Testing with Postman

1. **Import Collection:**
   - Create a new collection in Postman
   - Add the base URL: `http://localhost:3000`
   - Set up environment variables for `token`

2. **Test Flow:**
   - Register a new user
   - Copy the token from the response
   - Set the token as an environment variable
   - Use the token in subsequent requests

3. **Environment Variables:**
   ```
   base_url: http://localhost:3000
   token: <jwt_token_from_login>
   ```

---

## Error Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request (validation errors)
- **401**: Unauthorized (invalid credentials/token)
- **403**: Forbidden (insufficient permissions)
- **404**: Not Found
- **500**: Internal Server Error

---

## Rate Limiting

The API implements rate limiting to prevent abuse:
- **Window**: 15 minutes
- **Limit**: 100 requests per IP address
- **Response**: 429 Too Many Requests

---

## Security Notes

1. **Passwords**: All passwords are hashed using bcrypt with 12 salt rounds
2. **Tokens**: JWT tokens expire after 24 hours by default
3. **Validation**: All inputs are validated and sanitized
4. **CORS**: Configured for development and production environments
5. **Headers**: Security headers are set using Helmet middleware 