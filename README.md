# SplitEasy 💸

SplitEasy is a MERN stack expense-sharing application that helps friends manage shared trip expenses, organize travel groups, track individual balances, and settle shared expenses easily.

The application supports multiple users with secure authentication, private groups, and persistent expense records stored in MongoDB Atlas.

## Features

### User Authentication
- Register using name, email, and password.
- Login with email and password.
- Secure password hashing using bcryptjs.
- JWT-based authentication with token expiration.
- Protected API routes.
- Logout functionality.
- Each user can access only their own groups and expenses.

### Group Management
- Create multiple travel groups.
- Add 2–6 members to each group.
- Prevent duplicate member names.
- Display groups belonging to the logged-in user.
- Open and manage individual groups.
- Delete groups along with their associated expenses.

### Expense Management
- Add expenses with description, amount, and payer.
- Ensure the selected payer belongs to the group.
- View saved expenses.
- Update and delete expenses.
- Store expenses in MongoDB linked to their respective groups.
- Validate expense details.

### Expense Summary
- Calculate total group spending.
- Calculate equal share per person.
- Display how much each member paid.
- Calculate individual balances.

### Settle Up
- Calculate how much each member owes or should receive.
- Generate suggested payments between members.
- Minimize the number of transactions required to settle group expenses.
- Display clear payment instructions, such as "Karan pays Aman ₹400".
- Show an "All settled" message when no payments are required.

## Tech Stack

**Frontend**
- React
- Vite
- Bootstrap
- Bootstrap Icons
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- CORS

**Testing**
- Node.js built-in test runner
- VS Code REST Client for API testing

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SplitEasy
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a template.

Configure the environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_random_secret
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get logged-in user details | Protected |

### Group and Expense APIs

All group and expense endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/groups` | Get logged-in user's groups |
| POST | `/api/groups` | Create a new group |
| DELETE | `/api/groups/:id` | Delete a group and its expenses |
| GET | `/api/groups/:id/expenses` | Get expenses for a group |
| POST | `/api/groups/:id/expenses` | Add an expense |
| PUT | `/api/groups/:id/expenses/:expenseId` | Update an expense |
| DELETE | `/api/groups/:id/expenses/:expenseId` | Delete an expense |
| GET | `/api/groups/:id/settlements` | Calculate member balances and suggested payments |

## Settlement Calculation

SplitEasy calculates each member's balance using:

**Balance = Amount Paid − Equal Share**

- A positive balance means the member should receive money.
- A negative balance means the member owes money.
- Suggested payments match members who owe money with members who should receive money.

The settlement calculation is implemented as a reusable utility function and covered by automated tests.

## Security

- Passwords are hashed using bcryptjs before being stored.
- JWT tokens authenticate protected requests.
- Authentication middleware verifies incoming tokens.
- Group ownership is checked before accessing or modifying group data.
- Users cannot access another user's groups or expenses.
- Passwords are never included in API responses.
- Environment variables protect database credentials and JWT secrets.

## Testing

Run backend tests from the server directory:

```bash
npm test
```

The settlement utility tests cover:
- Three-member settlement calculations.
- Four-member settlement calculations.
- Groups where everyone has paid equally.
- Groups with no expenses.

## Production Build

To build the frontend:

```bash
cd client
npm install
npm run build
```

The production-ready frontend build is generated inside the `client/dist` directory.

## Deployment

Deployment links will be added after production deployment is completed.

- Live Application: https://splitease-namrata.vercel.app/

- Backend API: https://splitease-backend-nt1c.onrender.com/

- GitHub Repository: https://github.com/np212000/splitease-namrata

## Author

Namrata Ponda

Developed as part of the **CodGen Virtual Internship Program — Full Stack Development (MERN).