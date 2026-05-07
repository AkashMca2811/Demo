# MERN Real-Time Chat Application

This project is a full-stack chat application built with MongoDB, Express, React, Node.js, and Socket.io.

## Project Structure

- `backend/` – Express server, MongoDB models, JWT authentication, and Socket.io integration.
- `frontend/` – React app with login/register pages, chat UI, and real-time messaging.

## Setup Instructions

### 1. Clone or open the workspace

Open the folder in VS Code: `c:\Users\admin\Desktop\Mohit Singh`

### 2. Backend setup

1. Open a terminal in `backend/`.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Update `.env` values:

```env
MONGO_URI=mongodb://localhost:27017/mern-chat
JWT_SECRET=your_jwt_secret_here
PORT=5000
CLIENT_URL=http://localhost:5173
```

5. Start the backend server:

```bash
npm run dev
```

### 3. Frontend setup

1. Open a terminal in `frontend/`.
2. Run `npm install`.
3. Start the React app:

```bash
npm run dev
```

4. Open the browser at the address shown in the terminal (default: `http://localhost:5173`).

### 4. Using the app

- Register a new user.
- Login with your credentials.
- Choose another registered user from the sidebar.
- Send and receive messages in real time.

## Environment Variables

Use the `.env` file in `backend/` with the following variables:

- `MONGO_URI` – MongoDB connection string.
- `JWT_SECRET` – Secret string for signing JWT tokens.
- `PORT` – Backend server port (default: `5000`).
- `CLIENT_URL` – React app origin for CORS (default: `http://localhost:5173`).

## Notes

- The backend protects API routes using JWT verification.
- Passwords are hashed with bcrypt before saving.
- Socket.io broadcasts online user status and delivers messages in real time.
- The frontend stores the JWT in `localStorage`.
