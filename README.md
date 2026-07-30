# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# 🚀 ProjectFlow – Project Management System

A modern **Project Management System** built using the **MERN Stack** that helps organizations manage workspaces, projects, teams, tasks, and collaboration efficiently.

---

# 📌 Features

## 🔐 Authentication & Authorization

* JWT Authentication
* Secure Login & Registration
* Protected Routes
* Role-Based Access Control
* Owner, Manager & Member Permissions

---

## 🏢 Workspace Management

* Create Workspaces
* Edit Workspace
* Delete Workspace
* Public & Private Workspaces
* Workspace Dashboard

---

## 📁 Project Management

* Create Projects
* Assign Project Manager
* Project Status Tracking
* Priority Management
* Progress Tracking
* Technologies Used
* Project Dashboard

---

## 👥 Team Management

* Create Teams
* Add Members
* Team Leader Assignment
* Invite Members using Invite Code
* Team Details
* Team Dashboard

---

## ✅ Task Management

* Create Tasks
* Assign Tasks to Team Members
* Task Priority
* Task Status
* Due Dates
* Estimated Hours
* Task Progress

---

## 👤 User Management

* User Profiles
* Team Membership
* Project Membership
* Manager Assignment

---

## 📊 Dashboard

* Workspace Overview
* Project Statistics
* Team Statistics
* Task Progress
* Active Projects
* Pending Tasks
* Completed Tasks

---

# 🛠 Tech Stack

### Frontend

* React.js
* React Router DOM
* Tailwind CSS
* Lucide React
* Fetch API

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt

### Database

* MongoDB Atlas / Local MongoDB

---

# 📂 Folder Structure

```
ProjectFlow
│
├── Frontend
│   ├── src
│   ├── components
│   ├── pages
│   ├── context
│   ├── routes
│   └── config
│
├── Backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── utils
│   └── config
│
└── README.md
```

---

# 📦 Installation

## Clone Repository

```bash
git clone https://github.com/Achintya-92/ProjectFlow-Project-Management-System.git
```

---

## Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

Start Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd Frontend
npm install
```

Start Frontend

```bash
npm run dev
```

---

# 🔑 Roles

## 👑 Owner

* Create Workspaces
* Manage All Projects
* Create Teams
* Assign Managers
* Delete Projects
* Delete Teams
* Manage Members

---

## 👨‍💼 Manager

* Manage Assigned Workspace
* Manage Assigned Projects
* Create Teams
* Assign Tasks
* Track Progress
* Invite Members

---

## 👨‍💻 Member

* Join Team
* View Assigned Projects
* Update Task Status
* Collaborate with Team

---

# 📸 Screenshots

> Add screenshots after deployment.

* Login Page
* Dashboard
* Workspace
* Project Details
* Team Details
* Task Management

---

# 🚀 Future Improvements

* Notifications
* Real-time Chat
* Activity Timeline
* Calendar View
* File Uploads
* Comments
* Dark Mode
* Email Invitations
* Payment Integration
* Subscription Plans
* Analytics Dashboard
* Mobile Responsive Improvements

---

# 📈 Learning Outcomes

This project demonstrates practical implementation of:

* REST APIs
* JWT Authentication
* Role-Based Authorization
* MongoDB Relationships
* Mongoose Populate
* React Context API
* Protected Routes
* CRUD Operations
* Team Collaboration
* Project Architecture

---

# 👨‍💻 Author

**Lovejot Singh**

GitHub: https://github.com/Achintya-92

---

# 📄 License

This project is licensed under the MIT License.

Feel free to use, modify, and contribute.
