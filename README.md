# TNS Workforce Management Platform

A polished, light enterprise-style full-stack employee management application built with React, Vite, Framer Motion, Lucide, Express, Mongoose and MongoDB.

## Features

- TNS-branded enterprise dashboard
- Responsive sidebar/topbar layout
- Dynamic dashboard statistics from MongoDB
- Employee search and filters
- Add, edit, view and delete employees
- Animated modals, table rows, cards and toast notifications
- Loading skeletons and API error state
- Department distribution and workforce analytics
- Recent hires panel
- REST API with validation and duplicate-email handling
- Environment-based API and MongoDB configuration

## Project structure

```text
mongodb/
├── mbackend/
│   ├── models/Employee.js
│   ├── .env.example
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── mfrontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Run locally

### 1. Backend

```bash
cd mbackend
copy .env.example .env
npm install
npm run dev
```

Set `MONGODB_URI` in `.env` to your MongoDB connection string.

### 2. Frontend

Open a second terminal:

```bash
cd mfrontend
copy .env.example .env
npm install
npm run dev
```

Open the Vite URL shown in the terminal.

The frontend defaults to:

```text
http://localhost:5000/api
```

for the backend API.

## Interview talking points

The project demonstrates component-based React architecture, RESTful CRUD APIs, MongoDB persistence, reusable UI components, custom hooks, service-layer API abstraction, derived analytics, responsive UX and purposeful animation.

## UI design

The frontend uses a light enterprise SaaS visual system with responsive layouts, animated transitions, live MongoDB-derived metrics, charts, activity panels, quick actions, loading states and accessible interaction feedback.
