# Data-Flow Diagram

## Flow: Query Execution

1.  **User Action**: User clicks "Execute Query" button in Frontend (React).
2.  **State Update**: React component sets `loading` state to true.
3.  **API Request**: Frontend (Axios) sends `POST /api/assignments/execute` to Backend.
    *   Payload: `{ query: "SELECT * FROM ...", assignmentId: "..." }`
4.  **Backend Route**: Express router receives request at `/api/assignments/execute`.
5.  **Controller Logic**: `executeQuery` function is called.
6.  **Validation**: Basic security check (string match for forbidden keywords like DROP/DELETE).
7.  **Database Interaction**: Backend (`pg` pool) sends SQL query to **PostgreSQL Sandbox**.
8.  **Database Result**: PostgreSQL executes query and returns `rows` and `fields`.
9.  **Response**: Backend sends JSON response to Frontend.
    *   Payload: `{ rows: [...], fields: [...], rowCount: 5, duration: 12ms }`
10. **State Update**: React component updates `result` state and sets `loading` to false.
11. **UI Update**: `ResultsPanel` re-renders to display the data table.

## Mermaid Representation

```mermaid
sequenceDiagram
    participant User
    participant Frontend (React)
    participant Backend (Node/Express)
    participant PostgreSQL

    User->>Frontend (React): Clicks "Execute Query"
    Frontend (React)->>Backend (Node/Express): POST /api/assignments/execute
    Note over Backend (Node/Express): Validate Query (No DROP/DELETE)
    Backend (Node/Express)->>PostgreSQL: Execute SQL
    PostgreSQL-->>Backend (Node/Express): Return Rows/Result
    Backend (Node/Express)-->>Frontend (React): JSON Response { rows, fields }
    Frontend (React)-->>User: Display Result Table
```
