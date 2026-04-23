# CareerCV API Endpoints

Base URL: `http://localhost:5000/api`

## Authentication

### `POST /auth/signup`
Create a new user account.

Request body:
```json
{
  "name": "Amina Rahman",
  "email": "amina@example.com",
  "password": "password123"
}
```

### `POST /auth/login`
Login and receive a JWT token.

Request body:
```json
{
  "email": "amina@example.com",
  "password": "password123"
}
```

### `GET /auth/me`
Return the current logged-in user.

Headers:
```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Career Paths

### `GET /careers`
Fetch all career templates.

### `GET /careers/:careerName/suggestions`
Get career-based suggestions such as skills, projects, and ATS keywords.

Example:
`GET /careers/Software%20Engineer/suggestions`

## CV Management

### `GET /cvs`
Fetch all CVs for the logged-in user.

### `POST /cvs`
Create a new CV.

Headers:
```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

Request body:
```json
{
  "title": "Software Engineer CV",
  "careerPath": "Software Engineer",
  "template": "minimal",
  "personalInfo": {
    "fullName": "Amina Rahman",
    "email": "amina@example.com",
    "phone": "+880123456789",
    "location": "Dhaka, Bangladesh",
    "linkedin": "https://linkedin.com/in/amina",
    "portfolio": "https://amina.dev",
    "summary": "Student developer interested in building useful products."
  },
  "education": [
    {
      "institution": "University of Dhaka",
      "degree": "BSc in CSE",
      "startDate": "2022",
      "endDate": "2026",
      "details": "Relevant coursework: Data Structures, DBMS"
    }
  ],
  "skills": ["JavaScript", "React", "Node.js"],
  "projects": [
    {
      "title": "Task Manager",
      "description": "A productivity app for students.",
      "technologies": ["Next.js", "MongoDB"],
      "bullets": [
        "Built a task manager with authentication.",
        "Added responsive UI and CRUD features."
      ]
    }
  ],
  "experience": []
}
```

### `GET /cvs/:id`
Fetch one CV by ID.

### `PUT /cvs/:id`
Update an existing CV.

### `DELETE /cvs/:id`
Delete a CV.

## AI and Analysis

### `POST /cvs/generate-bullets`
Generate AI bullet points for projects or experience.

### `POST /cvs/analyze-job-match`
Check ATS score and match against a pasted job description.

Request body:
```json
{
  "cv": {
    "...": "same CV object as above"
  },
  "jobDescription": "Paste the target job description here"
}
```

## PDF Export

### `GET /cvs/:id/export-pdf`
Download the selected CV as a PDF file.

Headers:
```http
Authorization: Bearer YOUR_JWT_TOKEN
```
