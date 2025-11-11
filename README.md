# 🧑‍💼 HR Portal — MERN Stack (TypeScript)

A full-stack HR management portal built using **React (Vite + TypeScript)** on the frontend and **Express.js (TypeScript) + MongoDB + Mongoose** on the backend.  
Includes authentication, employee management (CRUD), protected routes, and role-based access (Admin, Editor, Viewer).

---

# Tech Stack

### Frontend

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Redux Toolkit + RTK Query
- React Hook Form + Zod
- React Hot Toast

### Backend

- Express.js (TypeScript)
- MongoDB + Mongoose
- JWT Authentication + Role-based access
- Bcrypt for password hashing
- Zod for validation

---

## Backend Setup

**1. Navigate to the backend folder**

```bash
cd backend
```

#### 2.Install Dependencies

```
npm install
```

#### 3. Create .env file

```
PORT=5000
MONGO_URI=mongodb://root:admin@localhost:27017/hr_portal?authSource=admin
JWT_ACCESS_SECRET=<your_jwt_access_secret>
JWT_REFRESH_SECRET=<your_jwt_refresh_secret>
ACCESS_EXPIRES_IN=15m
REFRESH_EXPIRES_IN=7d
```

#### 4. Run the development server

```
npm run dev
```

Backend will run on: http://localhost:5000

#### Automatic User Seeding

When you start the backend, it seeds default users automatically if not already present:

| Role   | Email                                           | Password   |
| ------ | ----------------------------------------------- | ---------- |
| Admin  | [admin@example.com](mailto:admin@example.com)   | Admin@123  |
| Editor | [editor@example.com](mailto:editor@example.com) | Editor@123 |
| Viewer | [viewer@example.com](mailto:viewer@example.com) | Viewer@123 |

# Frontend Setup

### 1. Navigate to frontend

```
cd frontend

```

### 2. Install dependencies

```
npm install

```

### 3. Create .env

```
VITE_API_URL=http://localhost:5000/api/v1
```

### 4. Run Vite development server

```
npm run dev
```

# Authentication Flow

- Register: New users can register but must log in manually after registration.

- Login: Authenticated users get JWT tokens (access + refresh).

- Protected Routes: /dashboard, /employees, etc. accessible only to logged-in users.

- Role-based Access:

  - Admin: Create, edit, delete employees.

  - Editor: Create, edit employees.

  - Viewer: Read-only access.

# Employee Management

- Add, edit, delete employees.

- Pagination (5 employees per page).

- Search by name/email.

- Filter by role and status.

- Zod validation with React Hook Form.

- React Hot Toast for alerts.

# API Endpoints

| Method | Endpoint                | Description                   | Protected | Roles         |
| ------ | ----------------------- | ----------------------------- | --------- | ------------- |
| POST   | `/api/v1/auth/register` | Register new user             | ❌        | —             |
| POST   | `/api/v1/auth/login`    | Login user                    | ❌        | —             |
| GET    | `/api/v1/employe`       | Get all employees (paginated) | ✅        | All           |
| POST   | `/api/v1/employe`       | Add new employee              | ✅        | Admin, Editor |
| PUT    | `/api/v1/employe/:id`   | Update employee               | ✅        | Admin, Editor |
| DELETE | `/api/v1/employe/:id`   | Delete employee               | ✅        | Admin         |

# Features

JWT Auth + Refresh token

Role-based API access

Paginated employee table

Validation using Zod

Toast notifications

Modern UI with Tailwind

Persistent authentication via Redux + RTK Query
