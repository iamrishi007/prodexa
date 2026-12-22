# Prodexa – Task Management Application

Prodexa is a full-stack task management application built to help users organize, manage, and track their daily tasks through a centralized dashboard.

The application provides secure authentication, task management, task status and priority tracking, dashboard statistics, analytics, and profile management.

## Tech Stack

### Frontend
- React.js
- JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- TanStack React Query
- Recharts
- Sonner

### Backend
- Go (Golang)
- Gin Framework
- GORM
- PostgreSQL
- JWT Authentication
- bcrypt
- godotenv

## Features

### Authentication
- User registration
- User login
- JWT-based authentication
- Protected routes
- Secure password hashing using bcrypt

### Task Management
- Create tasks
- View all tasks
- View individual task details
- Update tasks
- Delete tasks
- Search and filter tasks
- Manage task status and priority

### Dashboard
- Total task statistics
- Pending task statistics
- In-progress task statistics
- Completed task statistics
- Productivity overview

### Analytics
- Task status distribution
- Task priority distribution
- Visual charts using Recharts

### Profile
- View user profile
- Update profile information

### Settings
- Theme preference management

## Project Architecture

Prodexa follows a client-server architecture.

```text
                PROD EXA
                   |
          +--------+--------+
          |                 |
          v                 v
       FRONTEND           BACKEND
        React.js           Go + Gin
          |                 |
          v                 v
       Axios API          Routes
          |                 |
          |                 v
          |             Middleware
          |                 |
          |                 v
          |              Handlers
          |                 |
          |                 v
          |              Services
          |                 |
          |                 v
          |             Repositories
          |                 |
          |                 v
          |               GORM
          |                 |
          +-----------------+
                            |
                            v
                       PostgreSQL
```

## Folder Structure

### Backend

```text
server-side/
│
├── cmd/
│   └── api/
│       └── main.go
│
├── config/
│   └── db.go
│
├── dto/
│   ├── auth_dto.go
│   ├── profile_dto.go
│   └── task_dto.go
│
├── handlers/
│   ├── create_task_handler.go
│   ├── delete_task_handler.go
│   ├── get_all_tasks_handler.go
│   ├── get_task_by_id_handler.go
│   ├── login_handler.go
│   ├── profile_handler.go
│   ├── register_handler.go
│   ├── task_handler.go
│   ├── update_task_handler.go
│   └── user_handler.go
│
├── middlewares/
│   └── auth_middleware.go
│
├── models/
│   ├── task_model.go
│   └── user_model.go
│
├── repositories/
│   ├── task_repository.go
│   └── user_repository.go
│
├── routes/
│   ├── auth_routes.go
│   ├── task_routes.go
│   └── user_routes.go
│
├── services/
│   ├── auth_service.go
│   ├── create_task_service.go
│   ├── delete_task_service.go
│   ├── get_all_tasks_service.go
│   ├── get_task_by_id_service.go
│   ├── login_service.go
│   ├── profile_service.go
│   ├── register_service.go
│   ├── task_service.go
│   └── update_task_service.go
│
├── utils/
│   ├── jwt.go
│   └── password.go
│
├── .env
├── go.mod
└── go.sum
```

### Frontend

```text
client-side/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── ui/
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── ThemeContext.jsx
│   │
│   ├── features/
│   │   ├── analytics/
│   │   ├── auth/
│   │   ├── profile/
│   │   └── tasks/
│   │
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── routes/
│   ├── types/
│   ├── utils/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── package.json
├── index.html
└── vite.config.js
```

## Backend Architecture

The backend follows a layered architecture to separate responsibilities.

| Layer | Responsibility |
|---|---|
| Routes | Defines API endpoints |
| Middleware | Handles JWT authentication |
| Handlers | Receives HTTP requests and sends responses |
| DTOs | Defines request and response structures |
| Services | Contains business logic |
| Repositories | Handles database operations |
| Models | Represents database tables |
| Utils | Contains reusable JWT and password functions |
| Config | Manages database connection |

### Request Flow

```text
Client Request
      |
      v
    Routes
      |
      v
  Middleware
      |
      v
   Handler
      |
      v
   Service
      |
      v
 Repository
      |
      v
 PostgreSQL
      |
      v
 Client Response
```

## Authentication Flow

1. User registers with name, email, and password.
2. Backend validates registration data.
3. Password is hashed using bcrypt.
4. User information is stored in PostgreSQL.
5. During login, backend verifies the credentials.
6. Backend generates a JWT token.
7. Frontend uses the token for authenticated API requests.
8. Backend middleware validates the token before allowing protected operations.

## Task Status and Priority

### Status

| Status | Description |
|---|---|
| pending | Task is waiting to be started |
| in_progress | Task is currently being worked on |
| completed | Task is finished |

### Priority

| Priority | Description |
|---|---|
| low | Low-priority task |
| medium | Normal-priority task |
| high | High-priority task |

Default values:
- Status: `pending`
- Priority: `medium`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Profile

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/profile` | Get user profile |
| PATCH | `/api/users/profile` | Update user profile |

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend status |

## Getting Started

### Prerequisites

Make sure you have installed:

- Go
- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd prodexa
```

### 2. Backend Setup

```bash
cd server-side
go mod tidy
```

Create a `.env` file in the `server-side` directory.

Example configuration:

```env
PORT=3000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=prodexa
DB_PORT=5432
JWT_SECRET=your_secret_key
```

Use the environment variable names expected by your backend configuration.

Start the backend:

```bash
go run ./cmd/api
```

Backend URL:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client-side
npm install
```

Create a `.env` file in the `client-side` directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Environment Variables

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| DB_HOST | PostgreSQL host |
| DB_USER | Database username |
| DB_PASSWORD | Database password |
| DB_NAME | Database name |
| DB_PORT | PostgreSQL port |
| JWT_SECRET | JWT signing secret |
| VITE_API_URL | Backend API base URL |

Never commit actual `.env` files or secret credentials to GitHub.

## Key Technical Implementations

- REST API development using Go and Gin.
- Layered backend architecture.
- JWT authentication and middleware.
- Password hashing using bcrypt.
- PostgreSQL integration using GORM.
- React feature-based architecture.
- Reusable React components.
- Protected frontend routes.
- Axios-based API integration.
- React Query for server-state management.
- Dashboard analytics and charts.

## Future Enhancements

- Task due dates and reminders.
- Task categories and tags.
- Advanced task filtering and pagination.
- Team collaboration.
- Task assignment.
- Email notifications.
- Automated backend and frontend testing.
- Docker integration.
- CI/CD pipeline.

## Author

**Rushikesh Gaware**

Full Stack Developer

---

**Prodexa – Organize Your Work. Manage Your Tasks. Track Your Progress.**
