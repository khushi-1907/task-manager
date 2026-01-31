# 📝 Task Manager Web Application

## Overview

This is a **full-stack Task Management Web Application** built using **Next.js**, **Tailwind CSS**, and **MongoDB**.
Users can **create, view, update, and delete tasks** with a responsive and intuitive UI.
The app also supports **dark/light mode**, **task filters**, and **deadline tracking**.

This project was developed as part of a **Full Stack Development Internship Skill Assessment**.

---

## 🔧 Tech Stack

* **Frontend:** Next.js 14 (App Router) + React + Tailwind CSS
* **Backend:** Next.js API Routes (Node.js runtime) — RESTful APIs
* **Database:** MongoDB + Mongoose
* **Icons:** Lucide React Icons
* **HTTP Client:** Axios

---

## ⚡ Features

* **CRUD operations**: Create, Read, Update, Delete tasks
* **Task Fields:** Title, Description, Deadline, Completed Status
* **Task Filters:** All / Active / Completed
* **Dark / Light Mode** toggle
* **Persistent database storage** (tasks saved in MongoDB)
* **Responsive design** for mobile and desktop

---

## 📁 Project Structure

```
task-manager/
├── app/
│   ├── page.js              # Dashboard UI
│   └── api/
│       └── tasks/
│           └── route.js     # CRUD REST API
├── lib/
│   └── db.js                # MongoDB connection
├── models/
│   └── Task.js              # Task schema
├── utils/
│   └── api.js               # Axios instance
├── public/                  # Optional images for dark/light backgrounds
└── .env.local               # MongoDB URI
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd task-manager
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root:

```env
MONGODB_URI=<your-mongodb-connection-string>
```

Example:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tasksdb
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠 API Endpoints

| Method | Endpoint     | Description       | Request Body                                          |
| ------ | ------------ | ----------------- | ----------------------------------------------------- |
| GET    | `/api/tasks` | Get all tasks     | None                                                  |
| POST   | `/api/tasks` | Create a new task | `{ title, description, deadline }`                    |
| PUT    | `/api/tasks` | Update task by ID | `{ id, title?, description?, deadline?, completed? }` |
| DELETE | `/api/tasks` | Delete task by ID | `{ id }`                                              |

---

## 💡 Future Improvements

* User authentication (JWT-based) to make tasks **user-specific**
* Task prioritization and categorization
* Deployment on Vercel / Netlify with production database
* Unit testing and API documentation

---

## ✅ Notes

* Authentication is **optional** for this assignment, so all tasks are globally accessible.
* The focus is on **clean UI, REST API functionality, and database persistence**.

---

## 📌 Key Learning Outcomes

* Built a **full-stack application** using Next.js
* Implemented **CRUD REST API** without Express
* Connected **MongoDB database** with Mongoose
* Created a **responsive UI with Tailwind CSS**
* Added **dark/light mode, filters, and task management UX**
