# AITU Love - Student Dating Platform

A web application for AITU students to connect, make friends, and find meaningful relationships.

**Author:** Arlan Kadyr, SE-2434

## Project Structure (MVC Architecture)

```
AITU-LOVE/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   ├── profileController.js # Profile CRUD operations
│   │   └── matchController.js  # Match CRUD operations
│   ├── middleware/
│   │   ├── auth.js            # JWT verification & RBAC
│   │   └── errorHandler.js    # Global error handling
│   ├── models/
│   │   ├── User.js            # User schema (auth)
│   │   ├── Profile.js         # Profile schema (primary object)
│   │   └── Match.js           # Match schema (secondary object)
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   ├── profiles.js        # Profile routes
│   │   └── matches.js         # Match routes
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── server.js              # Express server entry point
├── Frontend/                   # HTML pages
├── css/                        # Stylesheets
└── img/                        # Images
```

## Two Related Objects

### 1. Profile (Primary Object)
User profiles containing personal information:
- firstName, lastName, gender
- hobbies, country, department
- interests, city, bio, photo
- lookingFor (friendship/relationship/study-partner)

### 2. Match (Secondary Object)
Connection requests between profiles:
- requester (Profile reference)
- recipient (Profile reference)
- status (pending/accepted/rejected)
- message

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Installation

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Edit `.env` file:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/aitu-love
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=7d
   ```

4. **Start MongoDB** (if using local):
   ```bash
   mongod
   ```

5. **Run the server:**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register new user |
| POST | /api/auth/login | Public | Login user |
| GET | /api/auth/me | Private | Get current user |

### Profiles
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/profiles | Public | Get all profiles |
| GET | /api/profiles/:id | Public | Get single profile |
| POST | /api/profiles | Admin | Create profile |
| PUT | /api/profiles/:id | Admin | Update profile |
| DELETE | /api/profiles/:id | Admin | Delete profile |

### Matches
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/matches | Public | Get all matches |
| GET | /api/matches/:id | Public | Get single match |
| POST | /api/matches | Admin | Create match |
| PUT | /api/matches/:id | Admin | Update match |
| DELETE | /api/matches/:id | Admin | Delete match |

## Role-Based Access Control (RBAC)

### User Roles
- **user**: Regular user, can view profiles and manage own profile
- **admin**: Full access to all CRUD operations

### Access Levels
- **Public**: GET routes (Read) - accessible to everyone
- **Private**: Requires JWT token (logged in users)
- **Admin**: POST, PUT, DELETE routes - only admin role

## Security Features

1. **Password Hashing**: bcrypt with salt rounds
2. **JWT Authentication**: Secure token-based auth
3. **Role-Based Access**: Admin-only write operations
4. **Input Validation**: Express-validator
5. **Error Handling**: Centralized error middleware

## Testing with Postman

### Create Admin User (via MongoDB)
```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "admin@aitu.edu.kz" },
  { $set: { role: "admin" } }
)
```

### Test Scenarios
1. **Register as user** → Try DELETE profile → Should fail (403)
2. **Login as admin** → Try DELETE profile → Should succeed
3. **Access without token** → Protected route → Should fail (401)
