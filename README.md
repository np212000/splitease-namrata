
# SplitEasy 💸

SplitEasy is a MERN stack expense-sharing application that helps friends manage shared trip expenses and calculate individual balances.

## Features

### Group Management
- Add up to 6 group members.
- Prevent duplicate member names.
- Store members in MongoDB.

### Expense Management
- Add expenses with description, amount, and payer.
- View saved expenses.
- Delete expenses.
- Store expense records in MongoDB.
- Validate expense details.

### Expense Summary
- Calculate total group spending.
- Calculate equal share per person.
- Display how much each member paid.
- Calculate individual balances.

### Backend
- REST APIs using Node.js and Express.
- MongoDB Atlas database integration.
- Mongoose models for Person and Expense.
- Input validation and error handling.
- CORS support.

## Tech Stack

**Frontend**
- React
- Vite
- Bootstrap
- Bootstrap Icons
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Project Structure

```text
SplitEasy/
├── client/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SplitEasy
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

http://localhost:5000

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/people | Get all members |
| POST | /api/people | Add a member |
| DELETE | /api/people/:id | Delete a member |
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Environment Variables

The backend requires a MongoDB Atlas connection string.

Create `server/.env` using `server/.env.example` as a template.

Never commit your actual `.env` file or database credentials.

## Production Build

To build the frontend:

```bash
cd client
npm run build
```

## Project Status

Week 2 backend integration completed:
- Express server connected to MongoDB Atlas.
- Person and Expense models created.
- REST API routes implemented.
- React frontend connected to backend APIs.
- Database persistence and error handling implemented.

## Author

Developed as part of the CodGen Virtual Internship Program — MERN Stack.
