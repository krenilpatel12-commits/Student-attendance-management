# 🎓 MERN Student Attendance Management System

[![Deployed on Render](https://img.shields.io/badge/Backend-Render-46a2f1?logo=render)](https://student-attandance-management-system.netlify.app/)
[![Deployed on Netlify](https://img.shields.io/badge/Frontend-Netlify-00c7b7?logo=netlify)](https://student-attandance-management-system.netlify.app/)
[![Docker](https://img.shields.io/badge/Docker-Hub-2496ed?logo=docker)](https://hub.docker.com/repository/docker/pradeep2005/mern-server/general)



## 📌 Overview

A **Full-Stack Student Attendance Management System** built with the **MERN stack**.  
It enables teachers to manage students, track attendance, and enforce **role-based access control** with a modern, responsive UI.



---
## 🧑‍💻 Demo Credentials

Use the following credentials to explore the application:

### 👩‍🏫 Teacher Login
- **ID:** `t001`  
- **Password:** `123456`

### 🎓 Student Login
- **ID:** `std_1`  
- **Password:** `linus@123`

⚠️ *These demo accounts are provided only for testing purposes.*


## ⚡ Technical Highlights

- Built with **MERN Stack** (MongoDB, Express.js, React, Node.js)  
- Secured with **bcrypt** for password hashing & **JWT** for authentication  
- Input validation handled using **express-validator**  
- Styled with **Tailwind CSS** for responsive and modern UI design  
- Version controlled with **Git & GitHub** for collaboration and source management 

---

🔄 **Flow**

- Commit pushed → GitHub Actions runs  
- **Backend**: Docker image built → pushed to Docker Hub → Render auto-deploys via webhook  
- **Frontend**: Netlify auto-builds & deploys React app  

---

🔒 **Environment Variables**

Both **frontend (Netlify)** and **backend (Render)** use environment variables for sensitive data (MongoDB URI, JWT secrets, API keys).  
➡️ No secrets are exposed in the codebase.  

---

🛠️ **Tech Stack**

- **Frontend**: React, Tailwind CSS, React Router DOM  
- **Backend**: Node.js, Express.js  
- **Database**: MongoDB + Mongoose  
- **Authentication**: JWT, bcrypt  
- **Validation & Security**: express-validator, sanitization  
- **Deployment**: GitHub Actions, Docker, Docker Hub, Render, Netlify  

---

✨ **Features**

👩‍🏫 **Teacher**  
- Add / delete students  
- Mark and update attendance  
- View student records in a dynamic table  

🎓 **Student**  
- Secure login  
- View personal attendance records  
- Track attendance percentage     
