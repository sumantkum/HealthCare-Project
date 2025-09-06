🏥 Healthcare Backend System

A comprehensive healthcare management backend system built with Node.js and PostgreSQL, featuring JWT authentication, patient and doctor management, and appointment scheduling capabilities.

🚀 Features

User Authentication: Secure JWT-based registration and login system

Patient Management: Create, read, update, and delete patient records

Doctor Management: Manage doctor profiles with specialization tracking

Appointment System: Assign doctors to patients with appointment notes

Role-Based Access: Secure endpoints with authentication middleware

Data Validation: Input validation for all API endpoints

PostgreSQL Integration: Proper schema design and relationships

🛠️ Technology Stack

Backend Framework: Node.js with Express.js

Database: PostgreSQL

Authentication: JSON Web Tokens (JWT)

Password Hashing: bcryptjs

Environment Management: dotenv

CORS: Enabled for cross-origin requests

📋 Prerequisites

Before running this application, ensure you have:

Node.js (v14 or higher)

PostgreSQL (v12 or higher)

npm or yarn package manager

⚙️ Installation
1. Clone the repository
git clone <repository-url>
cd healthcare-backend

2. Install dependencies
npm install

3. Set up PostgreSQL database
CREATE DATABASE healthcare_db;


Run the SQL schema provided in the database setup section to create the required tables.

4. Configure environment variables

Create a .env file in the root directory:

PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=healthcare_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

▶️ Running the Application
Development server
npm run dev

Production server
npm start


Server will start at http://localhost:3000 (or the port you set in .env).

📚 API Documentation
🔐 Authentication Endpoints

POST /api/auth/register → Register a new user

POST /api/auth/login → Login and receive JWT token

👨‍⚕️ Patient Endpoints (Require Auth)

POST /api/patients → Create patient

GET /api/patients → List patients

GET /api/patients/:id → Get patient by ID

PUT /api/patients/:id → Update patient

DELETE /api/patients/:id → Delete patient

🩺 Doctor Endpoints (Require Auth)

POST /api/doctors → Create doctor

GET /api/doctors → List doctors

GET /api/doctors/:id → Get doctor by ID

PUT /api/doctors/:id → Update doctor

DELETE /api/doctors/:id → Delete doctor

🔗 Mapping Endpoints (Require Auth)

POST /api/mappings → Assign doctor to patient

GET /api/mappings → List all mappings

GET /api/mappings/:patientId → Doctors assigned to a patient

DELETE /api/mappings/:id → Remove doctor from patient

🧪 Testing the API

Using curl:

Register a user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

Access with JWT Token
curl -X GET http://localhost:3000/api/patients \
  -H "Authorization: Bearer <your_jwt_token>"

🗄️ Database Schema

users → User authentication info

patients → Patient medical records

doctors → Doctor profiles and specializations

patient_doctor_mapping → Relationships between patients and doctors

🔒 Security Features

Passwords hashed with bcryptjs

JWT tokens for authentication

Input validation on all endpoints

Authorization checks (user can only access own data)

SQL injection prevention via parameterized queries

⚠️ Error Handling

The API returns proper HTTP status codes:

200 → Success

201 → Created successfully

400 → Bad request (validation error)

401 → Unauthorized

403 → Forbidden

404 → Not found

500 → Server error