# CipherSQLStudio

A web-based platform to practice SQL assignments with AI hints.

## Project Setup Instructions

1.  **Backend Setup**
    *   Open a terminal and go to the backend folder: `cd backend`
    *   Install dependencies: `npm install`
    *   Start the server: `npm run start`
    *   (Optional) to add data: `npm run seed`

2.  **Frontend Setup**
    *   Open a new terminal and go to the frontend folder: `cd frontend`
    *   Install dependencies: `npm install`
    *   Start the app: `npm run dev`
    *   Open the link shown (usually `http://localhost:5173`)

## Environment Variables Needed

Create a `.env` file in the `backend/` folder with these details:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ciphersql
PG_USER=postgres
PG_HOST=localhost
PG_DATABASE=postgres
PG_PASSWORD=password
PG_PORT=5432
LLM_API_KEY=your_api_key_here  (Optional: needed for hints)
```

## Technology Choices Explanation

*   **Frontend**: Used **React** because it's component-based and makes managing the UI state easy. **Vite** was chosen for fast build times. **SCSS** is used for styling to keep things organized with variables and nesting.
*   **Backend**: **Node.js** and **Express** were used to build a simple API.
*   **Database**:
    *   **MongoDB**: Used to store assignment questions and info because it's flexible with JSON data.
    *   **PostgreSQL**: Used as the sandbox for running the actual SQL queries because it's a standard relational database.
*   **Editor**: **Monaco Editor** (from VS Code) provides a good coding experience for writing SQL.
