# HMS - Hospital Management System

A comprehensive Hospital Management System backend with PostgreSQL database, user authentication, and Google OAuth integration.

## Features

- 🔐 **User Authentication**: Email/password and Google OAuth login
- 🗄️ **PostgreSQL Database**: Robust data storage with connection pooling
- 🔒 **JWT Authentication**: Secure token-based authentication
- 🛡️ **Security**: Password hashing, input validation, and rate limiting
- 📝 **API Documentation**: Complete REST API endpoints

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Copy the environment example file and configure your settings:

```bash
cp env.example .env
```

Edit `.env` with your configuration:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# PostgreSQL Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hms_db
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback
```

### 3. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE hms_db;
```

Run the database setup script:

```bash
node scripts/setup-db.js
```

### 4. Start the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe"
}
```

#### Login with Email/Password
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Google OAuth Login
```http
POST /api/auth/google
Content-Type: application/json

{
  "idToken": "google_id_token_here"
}
```

#### Get User Profile
```http
GET /api/auth/profile
Authorization: Bearer <jwt_token>
```

#### Update Password
```http
PUT /api/auth/password
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

### Health Check
```http
GET /health
```

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs
6. Copy Client ID and Client Secret to your `.env` file

## Database Schema

### Users Table
- `id`: Primary key
- `email`: Unique email address
- `password_hash`: Hashed password (nullable for Google OAuth users)
- `first_name`: User's first name
- `last_name`: User's last name
- `role`: User role (default: 'user')
- `google_id`: Google OAuth ID (nullable)
- `avatar_url`: Profile picture URL
- `is_active`: Account status
- `email_verified`: Email verification status
- `created_at`: Account creation timestamp
- `updated_at`: Last update timestamp

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Secure authentication tokens
- **Input Validation**: Express-validator middleware
- **CORS Protection**: Cross-origin request handling
- **Helmet**: Security headers
- **Rate Limiting**: Request throttling

## Development

### Project Structure
```
HMS/
├── config/
│   └── database.js          # Database configuration
├── database/
│   └── schema.sql           # Database schema
├── middleware/
│   └── auth.js              # Authentication middleware
├── models/
│   └── User.js              # User model
├── routes/
│   └── auth.js              # Authentication routes
├── scripts/
│   └── setup-db.js          # Database setup script
├── server.js                # Main server file
├── package.json             # Dependencies
└── README.md               # This file
```

### Available Scripts
- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon
- `npm test`: Run tests

## License

MIT License
