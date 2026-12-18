# AI-Powered Task & Productivity Management System

A full-stack task management application that helps users organize daily tasks, track productivity, and break large tasks into smaller actionable steps using an AI-assisted feature.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Logout functionality.

### Task Management
- Create, view, update, and delete tasks.
- Set task priority: High, Medium, Low.
- Track task status: Pending, In Progress, Completed.
- Organize tasks by category.
- Set task deadlines.
- Search, filter, and sort tasks.
- Dashboard statistics and progress tracking.

### AI Task Assistant
- Enter a task title.
- Generate smaller actionable steps.
- Display generated steps in the React dashboard.

**Note:** The current AI assistant uses a mock service that generates predefined task breakdown steps. It does not currently connect to an external AI/LLM provider.

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
SyncSaS Assessment/
├── frontend/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
└── backend/
    ├── models/
    ├── routes/
    ├── middleware/
    ├── services/
    ├── server.js
    └── .env
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/vishnu07734/Ai_Task_App
cd "SyncSaS Assessment"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/tasks | Get user tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| POST | /api/ai/breakdown | Generate task steps |

Protected endpoints require a valid JWT Bearer token.

## Security

- Passwords are hashed before storage.
- JWT authentication protects private routes.
- Tasks are associated with individual users.
- Environment variables store sensitive configuration.
- `.env` should not be committed to GitHub.

## Future Improvements

- Integrate a real AI/LLM provider.
- Add task reminders and notifications.
- Improve dashboard analytics.
- Add automated backend and frontend tests.
- Deploy the application.

## Author

Developed as a Graduate Software Engineer Trainee practical assignment.
