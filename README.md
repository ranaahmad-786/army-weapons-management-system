# Army Weapons Management System (Academic Demo)

A classroom project for **inventory accountability**: recording equipment, personnel, units, approved allocations, returns, and maintenance status. It is not an operational military command or weapons-use system.

## Technology
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcryptjs

## Features
- Login and role-aware access (Admin / Armoury Officer / Authorized Personnel)
- Equipment inventory CRUD
- Personnel register
- Allocation and return records
- Maintenance log
- Dashboard summary

> All records in this project are fictional demo data. Do not enter classified, sensitive, or real operational information.

## Setup
### 1. Requirements
Install Node.js (LTS) and MongoDB Community Server, or create a MongoDB Atlas database.

### 2. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```
Update `MONGO_URI` and `JWT_SECRET` in `backend/.env`.

Demo login after seeding:
- Email: `admin@example.com`
- Password: `Admin123!`

### 3. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL shown by Vite (normally http://localhost:5173).

## GitHub
1. Create a new repository named `army-weapons-management-system`.
2. Upload the extracted project folder, or use Git:
```bash
git init
git add .
git commit -m "Initial Army Weapons Management System project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/army-weapons-management-system.git
git push -u origin main
```
3. Replace `YOUR-USERNAME` with your own GitHub username. Never share your password or access token in chat.

## Project structure
```text
Army_Weapons_Management_System/
  backend/
    models/
    routes/
    middleware/
    server.js
    seed.js
  frontend/
    src/
    index.html
  docs/
    Lab-07-GitHub-Repository.md
    Lab-08-Backend-Development.md
    Lab-09-Frontend-Development.md
    Lab-10-Integration-and-Testing.md
```
