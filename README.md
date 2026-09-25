# Modern Estates Consultancy — Full-Stack Website

## Stack
- Frontend: React + Vite + Tailwind v3 + React Router + Axios
- Backend: Node + Express + MongoDB (Mongoose) + JWT
- Images: Cloudinary

## Folder Structure
- `client/` — React app (port 5173)
- `server/` — Express API (port 5000)

## Getting Started

### Start backend
cd server
npm run dev

### Start frontend (new terminal)
cd client
npm run dev

### Seed database (first time only)
cd server
npm run seed

## Admin Access
- URL: http://localhost:5173/admin/login
- Email: admin@modernestates.co.tz
- Password: ChangeMe123!

## API Endpoints
- POST   /api/auth/login
- GET    /api/auth/me
- GET    /api/properties
- GET    /api/properties/:id
- POST   /api/properties       (auth)
- PUT    /api/properties/:id   (auth)
- DELETE /api/properties/:id   (auth)
- GET    /api/services
- POST   /api/services         (auth)
- PUT    /api/services/:id     (auth)
- DELETE /api/services/:id     (auth)
- GET    /api/projects
- POST   /api/projects         (auth)
- PUT    /api/projects/:id     (auth)
- DELETE /api/projects/:id     (auth)
- POST   /api/messages         (public)
- GET    /api/messages         (auth)
- PATCH  /api/messages/:id/read (auth)
- DELETE /api/messages/:id     (auth)
- POST   /api/upload           (auth, multipart)

## Progress
- [x] Backend API + Models + Auth + Seed
- [x] Frontend foundation (Tailwind, Router, Axios)
- [x] Layout (Navbar, Footer, Logo)
- [x] Home page
- [x] Inner pages (Services, Properties, Projects, About, Contact)
- [x] Admin (Login, Dashboard, CRUD)
- [ ] Cloudinary image uploads (Batch 7)
- [ ] Deployment (Batch 8)

## Next Session
Resume at Batch 7 — create `client/src/components/ImageUploader.jsx`