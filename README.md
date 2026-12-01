# 🎓 EduSlot Smart Class

A full-stack web application for smart classroom seat booking and class session management in a university environment. Built with **React** (frontend) and **Node.js / Express / MongoDB** (backend), deployable on **Vercel**.

---

## 🚀 Live Demo

| Service | URL |
|---|---|
| Frontend | [https://eduslot-eosin.vercel.app](https://eduslot-eosin.vercel.app) |
| Backend API | [https://eduslot1.vercel.app](https://eduslot1.vercel.app) |

---

## ✨ Features

- **Role-based access control** — four distinct portals: Admin, University Head, Teacher, Student
- **Class session management** — teachers can create, schedule, start, complete, and cancel sessions
- **Smart seat booking** — students can browse available sessions and book seats in real time
- **University & department management** — admins can manage universities and departments
- **Teacher & student management** — university heads can add/remove teachers and students
- **Email notifications** — credentials and password-reset emails via SMTP / Nodemailer
- **JWT authentication** — secure token-based login with protected routes
- **Responsive UI** — clean React SPA with role-aware navigation

---

## 🧰 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Axios | HTTP client |
| CSS (custom) | Styling per page/component |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express 5 | REST API server |
| MongoDB + Mongoose 9 | Database & ODM |
| JSON Web Token (JWT) | Auth tokens |
| bcrypt | Password hashing |
| Nodemailer / Resend | Email delivery |
| dotenv | Environment config |
| Vercel | Serverless deployment |

---

## 📁 Project Structure

```
eduslot-smart-class-main/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT verification middleware
│   ├── models/
│   │   ├── User.js                # User schema (admin/head/teacher/student)
│   │   ├── University.js          # University schema
│   │   ├── ClassSession.js        # Class session schema
│   │   ├── Seat.js                # Seat booking schema
│   │   └── Notification.js        # Notification schema
│   ├── routes/
│   │   ├── auth.js                # Login, register, password reset
│   │   ├── university.js          # University CRUD
│   │   ├── teacherManagement.js   # Teacher management endpoints
│   │   ├── studentManagement.js   # Student management endpoints
│   │   ├── classRoutes.js         # Class session CRUD & status control
│   │   └── seat.js                # Seat booking endpoints
│   ├── utils/                     # Shared utilities (email helpers, etc.)
│   ├── server.js                  # Express app entry point + DB seeding
│   ├── vercel.json                # Vercel serverless config
│   └── .env                       # Environment variables (see below)
│
└── frontend/
    ├── public/                    # Static assets, manifest
    └── src/
        ├── components/
        │   └── Navbar.js          # Top navigation bar
        ├── pages/
        │   ├── Home.js            # Landing page
        │   ├── Login.js           # Login page
        │   ├── AdminDashboard.js  # Admin portal
        │   ├── UniversityHeadDashboard.js  # University head portal
        │   ├── TeacherDashboard.js         # Teacher portal
        │   ├── StudentDashboard.js         # Student portal
        │   └── SeatBooking.js     # Seat booking interface
        ├── App.js                 # Router + protected route logic
        └── config.js              # API base URL + auth headers helper
```

---

## 👥 User Roles

| Role | Portal URL | Capabilities |
|---|---|---|
| **Admin** | `/admin` | Manage universities, view system-wide data |
| **University Head** | `/university-head` | Manage teachers & students, view sessions |
| **Teacher** | `/teacher` | Create & manage class sessions |
| **Student** | `/student` + `/booking` | View sessions, book/cancel seats |

### 🌱 Default Seed Accounts

On first startup the backend automatically seeds the following accounts into MongoDB:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@eduslot.com` | `admin123` |
| University Head | `head@stanford.edu` | `head123` |
| Teacher | `teacher@stanford.edu` | `teacher123` |

> ⚠️ **Change all default passwords** before deploying to production.

---

## 🔌 API Endpoints

### Auth — `/api/auth`
| Method | Path | Description |
|---|---|---|
| POST | `/login` | Authenticate user, return JWT |
| POST | `/register` | Register new user |
| POST | `/forgot-password` | Send password-reset email |
| POST | `/reset-password` | Reset password via token |

### University — `/api/university`
| Method | Path | Description |
|---|---|---|
| GET | `/` | List universities |
| POST | `/` | Create university (admin) |

### Teachers — `/api/teachers`
| Method | Path | Description |
|---|---|---|
| GET | `/` | List teachers |
| POST | `/` | Add teacher |
| DELETE | `/:id` | Remove teacher |

### Students — `/api/students`
| Method | Path | Description |
|---|---|---|
| GET | `/` | List students |
| POST | `/` | Add student (sends credential email) |
| DELETE | `/:id` | Remove student |

### Classes — `/api/classes`
| Method | Path | Description |
|---|---|---|
| GET | `/` | List class sessions |
| POST | `/` | Create session (teacher) |
| PUT | `/:id/status` | Update session status |
| DELETE | `/:id` | Delete session |

### Seats — `/api/seat`
| Method | Path | Description |
|---|---|---|
| GET | `/` | Get seats for a class |
| POST | `/book` | Book a seat |
| POST | `/cancel` | Cancel a seat booking |

### Utility
| Method | Path | Description |
|---|---|---|
| GET | `/api/health` | Server & DB health check |
| GET | `/api/test-db` | Test DB query |

---

## ⚙️ Getting Started

### Prerequisites

- **Node.js** v18+
- **npm** v9+
- **MongoDB** (local instance or MongoDB Atlas)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/eduslot-smart-class.git
cd eduslot-smart-class
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
# MongoDB connection string
MONGODB_URI=mongodb://127.0.0.1:27017/eduslot

# JWT secret (use a long, random string in production)
JWT_SECRET=your_jwt_secret_here

# SMTP config for email (student credentials & password reset)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=EduSlot Admin <your_email@gmail.com>

# Server port
PORT=5000
```

Start the backend:

```bash
# Development (auto-restart on change)
npx nodemon server.js

# Production
npm start
```

The API will be available at `http://localhost:5000`.

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Optionally create a `.env` file in `frontend/`:

```env
# Override API base URL (defaults to http://localhost:5000 in dev)
REACT_APP_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm start
```

The app will open at `http://localhost:3000`.

---

## ☁️ Deployment (Vercel)

### Backend

The `backend/vercel.json` is already configured to deploy `server.js` as a serverless function.

```bash
cd backend
vercel --prod
```

Set the following **Environment Variables** in the Vercel dashboard:
- `MONGODB_URI`
- `JWT_SECRET`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`

### Frontend

```bash
cd frontend
vercel --prod
```

Set `REACT_APP_API_URL` to your deployed backend URL in the Vercel dashboard.

---

## 🔒 Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Secret key for signing JWT tokens |
| `PORT` | ❌ | Server port (default: `5000`) |
| `SMTP_HOST` | ❌ | SMTP server host |
| `SMTP_PORT` | ❌ | SMTP server port |
| `SMTP_SECURE` | ❌ | Use TLS (`true`/`false`) |
| `SMTP_USER` | ❌ | SMTP username/email |
| `SMTP_PASS` | ❌ | SMTP password / app password |
| `SMTP_FROM` | ❌ | From address for outgoing emails |
| `REACT_APP_API_URL` | ❌ | Frontend API base URL override |

> If SMTP variables are not set, emails fall back to console logging (useful for development).

---

## 📊 Database Models

### User
Fields: `name`, `email`, `password`, `role` (`admin` | `university_head` | `teacher` | `student`), `universityId`, `department`, `employeeId`, `designation`, `rollNumber`, `course`, `semester`, `status`, `resetPasswordToken`, `resetPasswordExpires`

### University
Fields: `name`, `code`, `location`, `departments[]`, `adminHeadId`

### ClassSession
Fields: `title`, `subjectCode`, `course`, `department`, `teacherId`, `teacherEmail`, `teacherName`, `roomNumber`, `date`, `startTime`, `endTime`, `scheduleTime`, `status` (`SCHEDULED` | `ONGOING` | `COMPLETED` | `CANCELLED`), `totalSeats` (default: 25)

### Seat
Fields: `classId`, `universityId`, `seatNumber`, `isBooked`, `bookedBy`, `bookedAt`
> Compound index on `(classId, seatNumber)` ensures seat numbers are unique per session.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License**.
