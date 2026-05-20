# 🛠️ Code Debugging Assessment

---

# 🚀 How to Run the Project

## 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd <repository-folder-name>
```

---

## 2️⃣ Install Dependencies

```bash
npm install
```

Or install Express separately if needed:

```bash
npm install express
```

---

## 3️⃣ Start the Server

```bash
node server.js
```

---

## ✅ Server Running

Terminal output:

```bash
Server running on port 3000
```

---

# 🐞 Summary of Key Fixes

## 🔥 Server Crash Fixes

### ✅ Fixed Undefined Variable in `GET /users`

#### Before
```js
res.json(userList)
```

#### After
```js
res.json(allUsers)
```

---

### ✅ Fixed Undefined Variable in `PUT /users/:id`

#### Before
```js
user.username = username
```

#### After
```js
user.name = name
```

---

# 🔢 Strict Type Matching Fixes

Route parameters from `req.params` are strings by default.

Converted IDs using:

```js
Number(req.params.id)
```

This fixed matching issues across:

- `/users/:id`
- `/notes/:id`
- `/profile/:id`
- `/user-notes/:userId`

---

# 🧠 Logic & State Fixes

## ✅ Fixed Database Wipe Bug in `GET /notes`

#### Before
```js
if (notes = [])
```

#### After
```js
if (notes.length === 0)
```

---

## ✅ Fixed Duplicate ID Generation in `POST /notes`

### Problem
`generateNoteId()` was called globally, causing every new note to receive the same ID.

### Solution
Moved ID generation inside the route handler.

---

## ✅ Fixed Login Validation Logic

#### Before
```js
if(email !== validEmail || password !== validPassword)
```

#### After
```js
if(email !== validEmail && password !== validPassword)
```

Users must now enter both correct credentials.

---

# 📦 Array Method Fixes

## ✅ Replaced `.filter()` with `.find()`

### Route:
```bash
GET /profile/:id
```

#### Before
```js
const user = users.filter(...)
```

#### After
```js
const user = users.find(...)
```

This correctly returns a single object instead of an array.

---

## ✅ Fixed Typo in Count Endpoint

#### Before
```js
notes.lenght
```

#### After
```js
notes.length
```

---

# ⏳ Async/Await Fixes

## ✅ Added Missing `await`

### Route:
```bash
GET /external-data
```

#### Before
```js
const data = fetchExternalData()
```

#### After
```js
const data = await fetchExternalData()
```

---

# 🛠️ API Endpoints

# 👤 Users

## GET `/users`
Fetch all users.

---

## GET `/users/:id`
Fetch a single user by ID.

### Responses
- `200` → User found
- `404` → User not found

---

## PUT `/users/:id`
Update a user's name.

---

## GET `/profile/:id`
Returns:

```json
{
  "name": "User Name"
}
```

---

# 📝 Notes

## GET `/notes`
Fetch all notes.

---

## GET `/notes/count`
Returns total note count.

### Example
```json
{
  "total": 2
}
```

---

## GET `/user-notes/:userId`
Fetch all notes belonging to a specific user.

---

## POST `/notes`
Create a new note.

### Required Body
```json
{
  "title": "Sample Title",
  "content": "Sample Content"
}
```

---

## DELETE `/notes/:id`
Delete a note by ID.

### Responses
- `200` → Note deleted
- `404` → Note not found

---

# ⚙️ Utilities

## POST `/login`

Simulates login validation.

---

## POST `/sum`

Accepts:

```json
{
  "a": 10,
  "b": 20
}
```

Returns:

```json
{
  "sum": 30
}
```

---

## GET `/external-data`

Safely resolves asynchronous mock external data fetching.

---

# 📝 Notes Management System

A clean, responsive, and minimalist **full-stack Notes Management System** built as part of a **Full-Stack Developer Assessment**.  
The application focuses on smooth user experience, modular architecture, real-time search, and instant database synchronization.

---

# ✨ Features

## 📋 Notes Management
- Create new notes
- View individual notes
- Update existing notes
- Delete notes instantly

---

## 🔍 Real-Time Search
- Search notes by:
  - Title
  - Content
- Powered by MongoDB `$regex` queries

---

## ⚡ Dynamic Sorting
- Notes are automatically sorted by:
  - Most recently updated
  - `updatedAt` descending order

---

## ✅ Validation
### Frontend Validation
- Prevents empty note titles
- Instant user feedback

### Backend Validation
- Secure validation layer
- Prevents invalid data insertion

---

## 🎨 Responsive UI
- Fully responsive layout
- Optimized for:
  - Mobile devices
  - Tablets
  - Desktop/Laptops
- Minimal dark-themed interface using Tailwind CSS

---

# 🛠️ Tech Stack

## Frontend
- React.js (Vite)
- Tailwind CSS

## Backend
- Node.js
- Express.js

## Database
- MongoDB

---

# 📁 Project Structure

```bash
notes-app/
│
├── notes-frontend/
│
└── notes-backend/

# 🚀 Getting Started

## 🔌 Prerequisites

Make sure you have installed:

- Node.js
- MongoDB

Also ensure MongoDB is running locally.

---

# ⚙️ Backend Setup

## 1️⃣ Navigate to backend folder

```bash
cd notes-backend
```

## 2️⃣ Install dependencies

```bash
npm install
```

## 3️⃣ Create `.env` file

Create a `.env` file inside the `notes-backend/` directory and add:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/notes-app
```

## 4️⃣ Start backend server

```bash
npm start
```

Backend will run on:

```bash
http://localhost:5000
```

---

# 💻 Frontend Setup

Open a second terminal and run:

## 1️⃣ Navigate to frontend folder

```bash
cd notes-frontend
```

## 2️⃣ Install dependencies

```bash
npm install
```

## 3️⃣ Start frontend development server

```bash
npm run dev
```

Frontend will run on:

```bash
http://localhost:5173
```

Open the generated URL in your browser.
