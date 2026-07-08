<div align="center">

# 💼 ApplyDesk

### A simple job application tracker built with the MERN stack.

Track applications, update progress, and manage your job search from one place.

<br>

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-API-000000?style=flat-square&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white)

</div>

---

## 📌 About

**ApplyDesk** is a full-stack job application tracker that helps users manage their applications in one private workspace.

Users can add opportunities, update application statuses, search and filter records, and view their progress through a simple dashboard.

---

## ✨ Features

- 🔐 User signup and login
- 🛡️ Protected routes
- ➕ Add job applications
- ✏️ Edit application details
- 🗑️ Delete applications
- 🔄 Update application status
- 🔍 Search and filter applications
- ↕️ Sort applications by date
- 📊 Dashboard with application statistics
- 👤 View and update profile information

---

## 🛠️ Tech Stack

| Frontend | Backend | Database | Authentication |
|---|---|---|---|
| React.js | Node.js | MongoDB | JWT |
| JavaScript | Express.js | Mongoose | bcrypt |
| CSS | REST API | MongoDB Atlas | Protected Routes |

---

## 📸 Screenshots

### Dashboard

<img src="./screenshots/dashboard.png" width="100%" alt="ApplyDesk Dashboard">

### Applications

<img src="./screenshots/applications.png" width="100%" alt="ApplyDesk Applications">

### Profile

<img src="./screenshots/profile.png" width="100%" alt="ApplyDesk Profile">

---

## ⚙️ How It Works

```text
User
  │
  ▼
React Frontend
  │
  ▼
Express REST API
  │
  ▼
MongoDB Database
```

The frontend sends requests to the Express API. The backend handles authentication and application operations, while MongoDB stores user and application data.

---

## 🚀 Run Locally

### Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd ApplyDesk
```

### Start the backend

```bash
cd Backend
npm install
npm run dev
```

Create a `.env` file inside the Backend folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### Start the frontend

```bash
cd Frontend/my-app
npm install
npm run dev
```

---

## 🧠 What I Learned

Through ApplyDesk, I gained practical experience with:

- Building React components and managing state
- Creating REST APIs with Express
- Working with MongoDB and Mongoose
- Implementing CRUD operations
- Building JWT authentication and protected routes
- Connecting frontend and backend applications
- Implementing search, filtering, and sorting
- Debugging API and routing issues

---

<div align="center">

### Built with curiosity, code, and quite a bit of debugging. 💜

**Gracy Singh**

</div>
