# Workora

A MERN-based job portal connecting candidates with recruiters.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT, bcryptjs
- API: Axios
- File Storage: Cloudinary
- Email: Nodemailer

## Prerequisites

- Node.js 20+
- npm
- MongoDB

## Installation

1. Clone the repository: `git clone https://github.com/parthbhat-stack08/Workora.git`
2. Run `npm install`
3. Run `npm --prefix server install`
4. Run `npm --prefix client install`
5. Copy `server/.env.example` to `server/.env`
6. Copy `client/.env.example` to `client/.env`
7. Run `npm run dev`

## Development URLs

- Frontend: http://localhost:5173

## Available Scripts

- `npm run dev` - Start frontend and backend
- `npm run dev:client` - Start frontend
- `npm run dev:server` - Start backend
- `npm run build` - Build frontend
- `npm test` - Run backend tests

## Team Branches

- `main` - Stable integrated project
- `feature/parth-backend-auth` - Backend and authentication
- `feature/rohit-frontend` - UI and recruiter pages
- `feature/pallavi-candidate` - Candidate pages and documentation

## Team Workflow

Work on your assigned feature branch and create a Pull Request into main. Avoid direct pushes to main.

## Environment Security

Never commit actual .env files, passwords, API keys or database credentials. Use the provided .env.example files.

## License

Developed for educational purposes.
