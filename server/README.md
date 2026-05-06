# MEVN Blog API

## 📌 Description

This project is a RESTful Blog API built using the **MEVN stack (MongoDB, Express, Node.js)**. It supports user authentication, CRUD operations for posts, and a comment system with role-based access control.

---

## 🚀 Features

* User Registration & Login (JWT Authentication)
* Password Hashing using bcrypt
* Create, Read, Update, Delete (CRUD) for Posts
* Comment System (Add & Retrieve comments)
* Role-Based Access Control:

  * Users can manage their own posts
  * Admin can delete any post
* Proper Error Handling with Status Codes

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT (Authentication)
* bcryptjs (Password hashing)

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone <your-repo-link>
cd server
```

### 2. Install dependencies

```
npm install
```

### 3. Create `.env` file

```
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run the server

```
npm run dev

or

nodemon index.js
```

Server will run at:

```
http://localhost:4000
```

---

## 🔐 Authentication

### Register

```
POST /api/auth/register
```

### Login

```
POST /api/auth/login
```

Returns a JWT token.

---

## 📝 Posts API

### Create Post (Auth Required)

```
POST /api/posts
```

### Get All Posts

```
GET /api/posts
```

### Get Single Post

```
GET /api/posts/:id
```

### Update Post (Owner Only)

```
PUT /api/posts/:id
```

### Delete Post

```
DELETE /api/posts/:id
```

* Owner → Can delete own post
* Admin → Can delete any post

---

## 💬 Comments API

### Add Comment (Auth Required)

```
POST /api/comments
```

### Get Comments by Post

```
GET /api/comments/:postId
```

---

## 🔑 Sample Credentials

### User

```
email: user@test.com
password: 123456
```

### Admin

```
email: testadmin@mail.com
password: testadmin
```

👉 To make admin:
Update user role in MongoDB:

```
"role": "admin"
```

---

## ⚠️ Error Handling

| Status Code | Description                     |
| ----------- | ------------------------------- |
| 400         | Bad Request                     |
| 401         | Unauthorized (No/Invalid Token) |
| 403         | Forbidden (Not Allowed)         |
| 404         | Not Found                       |
| 500         | Server Error                    |

---

## 🧪 Testing

Use Postman to test all endpoints:

* Register → Login → Copy Token
* Add `Authorization: Bearer <token>` for protected routes
* Test CRUD operations and role-based restrictions

---

## ✅ Project Status

✔ Backend API with CRUD
✔ Authentication (JWT)
✔ Role-Based Access (Admin/User)
✔ Comments System
✔ Error Handling

---

## 👨‍💻 Author

Your Name Here
Kirby Eala
---
