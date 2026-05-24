# SprintFlow 🚀

SprintFlow is a MERN Stack task management dashboard inspired by Jira and modern project management tools.

## Features

- Add Tasks
- Edit Tasks
- Delete Tasks
- Move Tasks between:
  - Todo
  - In Progress
  - Done
- Dashboard Statistics
- Responsive UI
- REST API Integration

## Tech Stack

### Frontend
- React
- Vite
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

## Folder Structure

```bash
client/
server/
```

## Installation

### Clone Repository

```bash
git clone https://github.com/udaykumar182002/sprintflow.git
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

### Backend Setup

```bash
cd server
npm install
node server.js
```

## API Endpoints

### Get Tasks

```bash
GET /tasks
```

### Add Task

```bash
POST /tasks
```

### Update Task

```bash
PUT /tasks/:id
```

### Delete Task

```bash
DELETE /tasks/:id
```

## Author

Uday Kumar
