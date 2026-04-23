# ✅ Taskmanager

A full-featured, production-ready **Task Management Web Application** built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Featuring JWT authentication, full CRUD, real-time filtering/searching/sorting, task statistics, and a modern dark-themed UI.

---

## 🚀 Live Demo

| Service | URL |
|---------|-----|
| Frontend | `https://taskmanager.vercel.app` *(replace with your URL)* |
| Backend API | `https://taskmanager-api.onrender.com` *(replace with your URL)* |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Validation | express-validator (backend), custom hooks (frontend) |
| Notifications | react-hot-toast |
| Hosting | Vercel (frontend), Render (backend), MongoDB Atlas (DB) |

---

## ✨ Features

### Authentication & Authorization
- ✅ User registration with hashed passwords (bcrypt, 12 salt rounds)
- ✅ User login returning JWT token
- ✅ Protected routes — all task APIs require valid Bearer token
- ✅ Users can only access their own tasks (ownership check on every operation)
- ✅ Token stored in localStorage, cleared on logout

### Task Management
- ✅ Create, Read, Update, Delete tasks
- ✅ Fields: Title, Description, Priority (Low/Medium/High), Due Date, Completion Status
- ✅ Toggle completion status (pending ↔ completed)
- ✅ Delete all completed tasks in one click

### Filtering, Search & Sort
- ✅ Filter by: All / Pending / Completed
- ✅ Filter by Priority: Low / Medium / High
- ✅ Debounced live search by title and description
- ✅ Sort by: Newest, Oldest, Priority, Due Date

### Statistics Dashboard
- ✅ Total Tasks
- ✅ Completed Tasks
- ✅ Pending Tasks
- ✅ Overdue Tasks (past due date, not completed)

### UI/UX
- ✅ Modern dark Catppuccin-themed design
- ✅ Responsive layout (mobile-friendly sidebar)
- ✅ Priority color indicators on task cards
- ✅ Overdue date highlighting
- ✅ Toast notifications for all actions
- ✅ Loading spinners and empty states
- ✅ Animated task cards with staggered reveals
- ✅ Edit task via modal
- ✅ Confirmation modal before destructive actions

---

## 📁 Project Structure

```
Taskmanager/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Register, Login, GetMe
│   │   └── taskController.js      # Full CRUD + Stats
│   ├── middleware/
│   │   ├── auth.js                # JWT verification middleware
│   │   └── validate.js            # express-validator rules
│   ├── models/
│   │   ├── User.js                # User schema (bcrypt pre-save hook)
│   │   └── Task.js                # Task schema with indexes
│   ├── routes/
│   │   ├── auth.js                # /api/auth/*
│   │   └── tasks.js               # /api/tasks/*
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # Entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsBar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskModal.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Auth state + JWT management
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx      # Main app view
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── utils/
│   │   │   └── api.js             # Axios instance + interceptors
│   │   ├── App.jsx                # Routes + Toaster
│   │   ├── index.css              # Global styles + CSS variables
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── render.yaml                    # Render backend deployment config
├── vercel.json                    # Vercel frontend deployment config
└── README.md
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- npm or yarn
- MongoDB Atlas account (free tier works)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/Taskmanager.git
cd Taskmanager
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/taskmanager
JWT_SECRET=your_very_long_random_secret_here
JWT_EXPIRE=7d
NODE_ENV=development
```

Start the backend:
```bash
npm run dev    # development (nodemon)
npm start      # production
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
```

The app will open at `http://localhost:3000`.

---

## 🌐 Deployment

### Backend → Render
1. Push repo to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set **Root Directory** to `backend`
5. Build command: `npm install` | Start command: `npm start`
6. Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`

### Frontend → Vercel
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Set **Root Directory** to `frontend`
4. Add environment variable: `REACT_APP_API_URL=https://your-api.onrender.com/api`
5. Deploy!

### Database → MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a database user
3. Whitelist IP `0.0.0.0/0` (for Render)
4. Copy the connection string to `MONGODB_URI`

---

## 📡 API Documentation

Base URL: `https://your-api.onrender.com/api`

All task routes require: `Authorization: Bearer <token>`

### Auth Endpoints

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/auth/register` | Register new user | ❌ |
| POST | `/auth/login` | Login user | ❌ |
| GET | `/auth/me` | Get current user | ✅ |

**POST /auth/register**
```json
// Request body
{ "name": "Jane Doe", "email": "jane@example.com", "password": "secret123" }

// Response 201
{ "success": true, "token": "eyJ...", "user": { "id": "...", "name": "Jane Doe", "email": "jane@example.com" } }
```

**POST /auth/login**
```json
// Request body
{ "email": "jane@example.com", "password": "secret123" }

// Response 200
{ "success": true, "token": "eyJ...", "user": { "id": "...", "name": "Jane Doe", "email": "jane@example.com" } }
```

### Task Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/tasks` | Get all tasks (supports query params) |
| GET | `/tasks/stats` | Get task statistics |
| GET | `/tasks/:id` | Get single task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| PATCH | `/tasks/:id/toggle` | Toggle completion |
| DELETE | `/tasks/:id` | Delete a task |
| DELETE | `/tasks/completed` | Delete all completed tasks |

**GET /tasks — Query Parameters**

| Param | Values | Description |
|-------|--------|-------------|
| `status` | `pending`, `completed` | Filter by status |
| `priority` | `Low`, `Medium`, `High` | Filter by priority |
| `search` | string | Search title & description |
| `sort` | `newest`, `oldest`, `priority`, `dueDate` | Sort order |

**POST /tasks — Request Body**
```json
{
  "title": "Buy groceries",       // required, max 100 chars
  "description": "Milk and eggs", // optional, max 500 chars
  "priority": "Medium",           // Low | Medium | High (default: Medium)
  "dueDate": "2025-12-31"         // optional ISO date
}
```

**GET /tasks/stats — Response**
```json
{
  "success": true,
  "stats": {
    "total": 12,
    "completed": 5,
    "pending": 7,
    "overdue": 2
  }
}
```

---

## 🔐 Security

- Passwords hashed with **bcrypt** (12 rounds)
- JWT tokens signed with a secret key, expire in 7 days
- All task routes verify JWT in `Authorization: Bearer` header
- Ownership verified before update/delete (prevents cross-user data access)
- Environment variables used for all sensitive config
- CORS configured to accept requests from the frontend URL only

---

## 📄 License

MIT — free for personal and commercial use.
