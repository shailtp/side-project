# Personal Finance Tracker

A modern and minimalist personal finance tracking application built with React, Node.js, and MySQL.

## Features

- Track expenses with ease
- Add, update, and delete expense entries
- Modern and clean user interface
- Secure data storage with MySQL

## Tech Stack

- Frontend: React.js
- Backend: Node.js with Express
- Database: MySQL
- Styling: Tailwind CSS

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```
3. Set up the database:
   - Create a MySQL database
   - Update the `.env` file with your database credentials

4. Start the application:
   ```bash
   # Start backend (from backend directory)
   npm run dev

   # Start frontend (from frontend directory)
   npm run dev
   ```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=finance_tracker
PORT=5000
```
