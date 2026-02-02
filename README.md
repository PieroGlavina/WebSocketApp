# WebSocketApp with Neon and Drizzle ORM

This project demonstrates how to integrate a Node.js/Express.js application with a Neon Postgres database using Drizzle ORM. It provides a complete CRUD API for managing users and demonstrates the full CRUD lifecycle.

## Features

- Express.js server with RESTful API endpoints
- Neon Postgres database integration using WebSocket driver
- Drizzle ORM for type-safe database operations
- Complete CRUD operations (Create, Read, Update, Delete)
- Database migrations using Drizzle Kit

## Prerequisites

- Node.js (v14 or higher)
- A Neon Postgres database account and connection string

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure your environment:
   - Copy the `.env.example` file to `.env` (if it doesn't exist, create it)
   - Add your Neon database connection string to the `.env` file:
     ```
     DATABASE_URL="postgresql://[user]:[password]@[neon_hostname]/[dbname]?sslmode=require&channel_binding=require"
     ```

## Database Migrations

1. Generate migrations based on your schema:
   ```bash
   npm run db:generate
   ```
2. Apply migrations to your database:
   ```bash
   npm run db:migrate
   ```

## Running the Application

Start the server:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

When the server starts, it will:
1. Connect to your Neon database
2. Run a CRUD demonstration in the console
3. Make the API endpoints available

## API Endpoints

- `GET /` - Welcome message
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create a new user
- `PUT /users/:id` - Update a user
- `DELETE /users/:id` - Delete a user

### Example API Usage

Create a new user:
```bash
curl -X POST http://localhost:8000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

Get all users:
```bash
curl http://localhost:8000/users
```

## Project Structure

- `src/index.js` - Main application file with Express server and API routes
- `src/db.js` - Database connection configuration
- `src/schema.js` - Database schema definition
- `drizzle.config.js` - Drizzle Kit configuration
- `drizzle/` - Generated migration files (created after running `npm run db:generate`)

## Technologies Used

- Express.js - Web server framework
- Drizzle ORM - Database ORM
- Neon - Serverless Postgres database
- dotenv - Environment variable management
