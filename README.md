# To-Do List REST API

## Project Description

This is a To-Do List REST API developed using Node.js, Express.js, and MongoDB. It allows users to create, view, update, and delete tasks. It also provides a feature to filter tasks based on their completion status.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- Visual Studio Code

## Features

- Create a new task.
- View all tasks.
- View a specific task using its ID.
- Update existing task details.
- Delete a task.
- Filter completed and pending tasks.

## Project Structure

```text
server/
├── Config/
│   └── db.js
├── model/
│   └── task.js
├── Routes/
│   └── taskRoutes.js
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── TO-DO-LIST.postman_collection.json
```

## Project Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### 2. Open the Project Folder

```bash
cd server
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project folder and add:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/Taskdb
```

Make sure MongoDB is running before starting the application.

### 5. Run the Application

For development:

```bash
npm run dev
```

Or:

```bash
npm start
```

The server runs at:

`http://localhost:5001`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks?completed=true` | Get completed tasks |
| GET | `/api/tasks?completed=false` | Get pending tasks |

## Task Data Fields

- `title`: Task title (String)
- `description`: Task description (String)
- `isCompleted`: Completion status (Boolean)
- `dueDate`: Task deadline (Date)

## API Testing

The API endpoints are tested using Postman. MongoDB Compass is used to view and verify the stored task data.

The exported Postman collection is also included in this repository.

## Conclusion

This project helped me understand REST API development, CRUD operations, database connectivity, and API testing using Node.js, Express.js, MongoDB, and Postman.
