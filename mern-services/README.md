# MERN Online Service Provider (Semester Project)

Simple full-stack site where users browse services (Electronics, Plumber, Electrician, AC Repair, etc.), book them, providers manage their own services & bookings, and admin manages everything.

## Tech
- MongoDB + Mongoose
- Express.js
- React (Vite) + plain CSS
- JWT auth (3 roles: user, provider, admin)

## Folder structure
```
mern-services/
  backend/      # Express API
  frontend/     # React app
```

## 1) Setup MongoDB
Install MongoDB locally OR use a free MongoDB Atlas cluster. Copy your connection string.

## 2) Backend
```bash
cd backend
npm install
# create a .env file:
#   MONGO_URI=mongodb://127.0.0.1:27017/services
#   JWT_SECRET=mysecret123
#   PORT=5000
npm run dev
```
Server runs on http://localhost:5000

## 3) Frontend
```bash
cd frontend
npm install
npm run dev
```
Opens http://localhost:5173

## 4) Create an admin
Register a normal user, then in MongoDB shell:
```
use services
db.users.updateOne({email:"you@mail.com"},{$set:{role:"admin"}})
```
Or register with role `provider` from the signup page to test provider dashboard.

## Features
- Auth: register/login (user / provider / admin)
- Browse services by category
- Book a service
- User: see "My Bookings"
- Provider: add/edit/delete own services, view bookings on their services
- Admin: manage all users and all services

Good luck with your semester project!
