require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./Config/db');
const taskRoutes = require('./Routes/taskRoutes');

const app = express();

const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'To-Do List REST API is running'
    });
});

// Task API routes
app.use('/api/tasks', taskRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).json({
        message: 'Internal server error. Please try again later.'
    });
});

// Connect database and start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

    } catch (error) {
        console.error('Unable to start server:', error.message);
        process.exit(1);
    }
};

startServer();