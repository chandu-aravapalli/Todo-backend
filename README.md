# Todo Backend API

A RESTful API for managing todo tasks built with Express.js, TypeScript, and Prisma.

## Features

- ✅ Create, read, update, and delete tasks
- ✅ Mark tasks as completed/incomplete
- ✅ Color-coded tasks
- ✅ Input validation and error handling
- ✅ TypeScript for type safety
- ✅ MySQL database with Prisma ORM

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MySQL
- **ORM**: Prisma
- **Development**: ts-node-dev

## Prerequisites

- Node.js (v16 or higher)
- MySQL database
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

1. Create a MySQL database:
```sql
CREATE DATABASE todo_db;
```

2. Update the `.env` file with your database credentials:
```env
DATABASE_URL="mysql://username:password@localhost:3306/todo_db"
PORT=3001
NODE_ENV=development
```

3. Generate Prisma client and push schema:
```bash
npm run db:generate
npm run db:push
```

### 3. Development

Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3001`

### 4. Production Build

```bash
npm run build
npm start
```

## API Endpoints

### Tasks

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

### Health Check

- `GET /health` - Server health status

## Request/Response Examples

### Create Task
```bash
POST /api/tasks
Content-Type: application/json

{
  "title": "Buy groceries",
  "color": "blue"
}
```

### Update Task
```bash
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Buy groceries and milk",
  "completed": true,
  "color": "green"
}
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## Environment Variables

- `DATABASE_URL` - MySQL connection string
- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment (development/production) 