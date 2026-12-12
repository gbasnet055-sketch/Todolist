const express = require('express');
const mongoose = require('mongoose');
const Task = require('../model/task');

const router = express.Router();

// CREATE TASK - POST /api/tasks
router.post('/', async (req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        // Validate task title
        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required'
            });
        }

        const task = await Task.create({
            title,
            description,
            isCompleted,
            dueDate
        });

        res.status(201).json({
            message: 'Task created successfully',
            task
        });

    } catch (error) {
        if (error.name === 'ValidationError' ||
            error.name === 'CastError') {
            return res.status(400).json({
                message: error.message
            });
        }

        next(error);
    }
});


// READ ALL TASKS - GET /api/tasks
router.get('/', async (req, res, next) => {
    try {
        const filter = {};

        // Filter tasks by completion status
        if (req.query.completed !== undefined) {

            if (!['true', 'false'].includes(req.query.completed)) {
                return res.status(400).json({
                    message: 'Completed must be true or false'
                });
            }

            filter.isCompleted = req.query.completed === 'true';
        }

        const tasks = await Task.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
});


// READ INDIVIDUAL TASK - GET /api/tasks/:id
router.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
});


// UPDATE TASK - PUT /api/tasks/:id
router.put('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const allowedFields = [
            'title',
            'description',
            'isCompleted',
            'dueDate'
        ];

        const updates = {};

        // Accept only permitted fields
        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'Provide valid task information to update'
            });
        }

        if (
            Object.prototype.hasOwnProperty.call(updates, 'title') &&
            (typeof updates.title !== 'string' || !updates.title.trim())
        ) {
            return res.status(400).json({
                message: 'Task title cannot be empty'
            });
        }

        const task = await Task.findByIdAndUpdate(
            id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task updated successfully',
            task
        });

    } catch (error) {
        if (error.name === 'ValidationError' ||
            error.name === 'CastError') {
            return res.status(400).json({
                message: error.message
            });
        }

        next(error);
    }
});


// DELETE TASK - DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully',
            deletedTask: task
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;