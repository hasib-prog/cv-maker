# CareerCV – AI-powered CV Builder for Students

CareerCV is a beginner-friendly full-stack web application that helps students create professional, ATS-friendly CVs for specific career paths such as Software Engineer, Marketing Manager, Pharmacist, and Cybersecurity Analyst.

It includes:

- JWT authentication
- Career-based skill and project suggestions
- AI-powered resume bullet generation
- ATS score checker
- Job description keyword matching
- Multiple CV templates
- Real-time CV preview
- PDF export
- Responsive UI

## Tech Stack

- Frontend: Next.js 14, React, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB
- Authentication: JWT
- AI: OpenAI API with fallback mode if no API key is provided
- PDF Export: Puppeteer
- Free deployment targets: Vercel for frontend, Render or Railway for backend

## Project Structure

```text
cv_maker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── context/
│   │   └── lib/
│   ├── .env.example
│   ├── next.config.js
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
├── API_ENDPOINTS.md
└── package.json
```

## Database Design

### 1. Users

- `name`
- `email`
- `password`

### 2. CVs

- `user`
- `title`
- `careerPath`
- `template`
- `personalInfo`
- `education`
- `skills`
- `projects`
- `experience`
- `atsScore`
- `analysis`

### 3. CareerTemplates

- `name`
- `description`
- `suggestedSkills`
- `suggestedProjects`
- `keywords`

### 4. Skills

- `careerPath`
- `name`
- `category`

## Features

### User Authentication

Students can sign up, log in, stay authenticated with JWT, and log out securely.

### Career Path Selection

The app includes starter career paths with pre-defined skills, project ideas, and ATS keywords.

### Dynamic CV Builder

Students can fill in:

- Personal information
- Education
- Skills
- Projects
- Experience

### Career-Based Smart Suggestions

The backend returns role-specific suggestions so beginners know which skills and projects to include.

### AI CV Generator

The app can use OpenAI to generate bullet points. If `OPENAI_API_KEY` is not set, the backend automatically uses a simple fallback generator so the project still works for free.

### ATS Score Checker

The ATS score uses:

- CV completeness
- Career keywords
- Job description keyword matching

### Job Description Matching

Students can paste a job description and see:

- Matched keywords
- Missing keywords
- Suggestions to improve the CV

### Templates

Included templates:

- Minimal
- Modern
- Professional

### PDF Export

The backend generates downloadable PDFs using Puppeteer.

## Step-by-Step Setup

## 1. Clone or open the project

```bash
cd /Users/macbook/Documents/cv_maker
```

## 2. Install dependencies

From the project root:

```bash
npm run install:all
```

If you prefer installing separately:

```bash
cd backend && npm install
cd frontend && npm install
```

## 3. Configure backend environment

Create a file named `backend/.env` based on `backend/.env.example`.

Example:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/careercv
JWT_SECRET=replace_with_a_secure_secret
CLIENT_URL=http://localhost:3000
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
```

## 4. Configure frontend environment

Create a file named `frontend/.env.local` based on `frontend/.env.example`.

Example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 5. Start MongoDB

Use one of these free options:

- Local MongoDB Community Server
- MongoDB Atlas free tier

If using local MongoDB:

```bash
mongod
```

## 6. Seed starter career data

```bash
cd backend
npm run seed
```

## 7. Run the backend

```bash
cd backend
npm run dev
```

Backend runs on:
`http://localhost:5000`

## 8. Run the frontend

Open a second terminal:

```bash
cd frontend
npm run dev
```

Frontend runs on:
`http://localhost:3000`

## Deployment Guide

## Frontend on Vercel

1. Push the project to GitHub.
2. Import the `frontend` folder into Vercel.
3. Set the root directory to `frontend`.
4. Add the environment variable:
   - `NEXT_PUBLIC_API_URL=https://your-backend-url/api`
5. Deploy.

## Backend on Render

1. Push the project to GitHub.
2. Create a new Web Service on Render.
3. Set the root directory to `backend`.
4. Build command:
   `npm install`
5. Start command:
   `npm start`
6. Add environment variables from `backend/.env.example`.
7. Set `MONGO_URI` to MongoDB Atlas free tier or another free MongoDB connection.

## Backend on Railway

1. Create a new project from GitHub.
2. Choose the `backend` folder.
3. Add environment variables.
4. Deploy and copy the public backend URL.
5. Update the Vercel frontend environment variable to use the Railway backend URL.

## API Documentation

The API endpoint list is available in [API_ENDPOINTS.md](/Users/macbook/Documents/cv_maker/API_ENDPOINTS.md).

## Beginner Notes

- The backend uses a clear folder structure: models, controllers, routes, services, and middleware.
- The frontend uses simple React state instead of a complex global state library.
- OpenAI is optional. The app still works without it.
- Career suggestion data is seeded so students can start quickly.
- Most files include straightforward naming and small functions to keep the project easy to follow.

## Suggested Improvements

If you want to extend this project later, good next steps are:

- Add profile photos
- Save multiple versions of the same CV
- Add admin management for career paths
- Add richer template customization
- Add email verification or password reset
- Add unit and integration tests

## Important Files

- Backend entry: [backend/src/server.js](/Users/macbook/Documents/cv_maker/backend/src/server.js)
- Backend routes: [backend/src/app.js](/Users/macbook/Documents/cv_maker/backend/src/app.js)
- Main CV builder: [frontend/src/components/BuilderWorkspace.jsx](/Users/macbook/Documents/cv_maker/frontend/src/components/BuilderWorkspace.jsx)
- Real-time preview: [frontend/src/components/CVPreview.jsx](/Users/macbook/Documents/cv_maker/frontend/src/components/CVPreview.jsx)
- Dashboard: [frontend/src/components/DashboardView.jsx](/Users/macbook/Documents/cv_maker/frontend/src/components/DashboardView.jsx)

## License

This project uses only free and beginner-friendly technologies and can be adapted for learning, portfolios, and personal projects.
