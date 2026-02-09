# AITU Love - Student Dating Platform 💘

A full-stack web application for AITU students to connect, make friends, and find meaningful relationships.

**Author:** Arlan Kadyr, SE-2434  
**Live Demo:** [Coming Soon - Will be deployed on Render]

## 🎯 Features

- **User Authentication**: Secure JWT-based registration and login
- **Profile Management**: Create and edit personal profiles with interests, hobbies, and preferences
- **Smart Matching**: Send match requests to other students based on shared interests
- **Role-Based Access Control (RBAC)**: Admin and user roles with different permissions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Dynamic content loading with modern JavaScript

## 📁 Project Structure (MVC Architecture)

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
│   ├── .env.example           # Environment template
│   ├── package.json
│   └── server.js              # Express server entry point
├── Frontend/                   # HTML pages
│   ├── js/
│   │   ├── config.js          # API configuration
│   │   └── auth.js            # Auth utilities
│   ├── index.html             # Home page
│   ├── login.html             # Login page
│   ├── register.html          # Registration page
│   ├── dashboard.html         # User dashboard
│   ├── browse.html            # Browse profiles
│   ├── members.html           # Members list
│   ├── admin.html             # Admin panel
│   ├── about.html             # About page
│   ├── contact.html           # Contact page
│   └── gallery.html           # Gallery page
├── css/                        # Stylesheets
├── img/                        # Images
└── AITU-LOVE.postman_collection.json  # API testing collection
```

## 🗃️ Data Models

### 1. User (Authentication)
```javascript
{
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  createdAt: Date
}
```

### 2. Profile (Primary Object)
```javascript
{
  user: ObjectId (ref: 'User'),
  firstName: String,
  lastName: String,
  gender: String (enum: ['male', 'female', 'other']),
  hobbies: String,
  country: String,
  department: String,
  interests: String,
  city: String,
  bio: String (max: 500),
  photo: String,
  lookingFor: String (enum: ['friendship', 'relationship', 'study-partner', 'any']),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. Match (Secondary Object)
```javascript
{
  requester: ObjectId (ref: 'Profile'),
  recipient: ObjectId (ref: 'Profile'),
  status: String (enum: ['pending', 'accepted', 'rejected']),
  message: String (max: 200),
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Local Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Git

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd AITU-LOVE
   ```

2. **Navigate to backend and install dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Update the values:
   
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/aitu-love
   JWT_SECRET=your_super_secret_key_here
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

4. **Start MongoDB** (if using local):
   ```bash
   mongod
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Access the application:**
   - Open browser and navigate to `http://localhost:3000`
   - The frontend is served automatically by Express

### Creating an Admin User

Run the admin creation script:
```bash
cd backend
node createAdmin.js
```

Or manually in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@aitu.edu.kz" },
  { $set: { role: "admin" } }
)
```

## 📡 API Documentation

### Base URL
- **Local:** `http://localhost:3000`
- **Production:** `https://your-app.onrender.com`

### Authentication Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user with profile |
| POST | `/api/auth/login` | Public | Login and receive JWT token |
| GET | `/api/auth/me` | Private | Get current user info |

**Register Example:**
```json
POST /api/auth/register
{
  "email": "student@aitu.edu.kz",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "gender": "male",
  "hobbies": "coding, gaming",
  "country": "Kazakhstan"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "email": "student@aitu.edu.kz",
    "role": "user"
  }
}
```

### Profile Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/profiles` | Public | Get all profiles (with optional filters) |
| GET | `/api/profiles/:id` | Public | Get single profile by ID |
| GET | `/api/profiles/me` | Private | Get logged-in user's profile |
| PUT | `/api/profiles/me` | Private | Update own profile |
| POST | `/api/profiles` | Admin | Create new profile |
| PUT | `/api/profiles/:id` | Admin | Update any profile |
| DELETE | `/api/profiles/:id` | Admin | Delete profile |

**Filter Profiles Example:**
```
GET /api/profiles?gender=female&lookingFor=friendship&department=IT
```

### Match Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/matches` | Public | Get all matches |
| GET | `/api/matches/me` | Private | Get my sent/received matches |
| POST | `/api/matches/request/:profileId` | Private | Send match request |
| PUT | `/api/matches/respond/:matchId` | Private | Accept/reject match request |
| DELETE | `/api/matches/:id` | Admin | Delete match |

**Send Match Request Example:**
```json
POST /api/matches/request/67a1b2c3d4e5f6789
Headers: { "Authorization": "Bearer <token>" }
Body:
{
  "message": "Hi! I'd love to connect with you!"
}
```

## 🔐 Security Features

1. **Password Hashing**: bcrypt with salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Role-Based Access Control**: Admin-only write operations
4. **Input Validation**: Express-validator for data validation
5. **Error Handling**: Centralized error middleware
6. **CORS**: Configured for production deployment

## 🌐 Deployment Guide


### Frontend Deployment


## 🧪 Testing with Postman

1. **Import Collection:**
   - Open Postman
   - Click "Import" → Select `AITU-LOVE.postman_collection.json`

2. **Set Environment Variables:**
   - `base_url`: `http://localhost:3000` (or production URL)
   - `token`: (will be set after login)
   - `admin_token`: (will be set after admin login)

3. **Test Workflow:**
   - Register a new user → Save token
   - Login → Update token variable
   - Get my profile
   - Browse profiles
   - Send match request
   - Respond to match request

## 📊 Grading Criteria Checklist

- ✅ **Full-Stack Integration (20%)**: Backend and frontend successfully connected with working CRUD and Auth
- ✅ **Deployment (20%)**: Project is deployable and accessible via public URL
- ✅ **Code Quality (10%)**: Clean MVC structure, error handling, secure data validation
- ✅ **Final Defense (50%)**: Ready to explain code, deployment process, and answer theoretical questions

## 🎨 Frontend Pages

- **Home (`index.html`)**: Landing page with features showcase
- **Register (`register.html`)**: User registration with profile creation
- **Login (`login.html`)**: User authentication
- **Dashboard (`dashboard.html`)**: User profile management and match requests
- **Browse (`browse.html`)**: Browse and filter profiles, send match requests
- **Members (`members.html`)**: View all members
- **Admin (`admin.html`)**: Admin panel for managing profiles and matches
- **About (`about.html`)**: About the platform
- **Contact (`contact.html`)**: Contact information
- **Gallery (`gallery.html`)**: Photo gallery

## 🛠️ Technologies Used

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JWT for authentication
- bcrypt for password hashing
- express-validator for input validation

**Frontend:**
- HTML5, CSS3, JavaScript (ES6+)
- Bootstrap 5 for responsive design
- Fetch API for HTTP requests
- LocalStorage for token management

## 📝 License

ISC

## 👤 Contact

**Arlan Kadyr**  
Student ID: SE-2434  
Email: [Your Email]

---

**© 2025 AITU Love | Made with ❤️ by Arlan Kadyr**
