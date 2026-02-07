const Task = require('../models/Task');
const { taskSchema } = require('../utils/validation');

const createTask = async (req, res) => {
    try {
        const { title, description } = taskSchema.parse(req.body);
        const task = new Task({
            title,
            description,
            createdBy: req.user.id
        });
        await task.save();

        // Populate user details for immediate display
        await task.populate('createdBy', 'email role');
        res.status(201).json(task);
    } catch (err) {
        if (err.name === 'ZodError') {
            return res.status(400).json({ errors: err.errors });
        }
        res.status(500).json({ message: 'Server error' });
    }
};

const getAllTasks = async (req, res) => {
    try {
        // Fetch all tasks and populate creator info
        const tasks = await Task.find().populate('createdBy', 'email role');
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const updateTask = async (req, res) => {
    try {
        const { title, description } = taskSchema.parse(req.body);
        let task = await Task.findById(req.params.id);

        if (!task) return res.status(404).json({ message: 'Task not found' });

        // Check ownership or admin role
        if (task.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to update this task' });
        }

        task = await Task.findByIdAndUpdate(req.params.id, { title, description }, { new: true }).populate('createdBy', 'email role');
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) return res.status(404).json({ message: 'Task not found' });

        // Admin can delete any, User can delete own
        if (task.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access Denied: Insufficient Permissions' });
        }

        await task.deleteOne();
        res.json({ message: 'Task removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { createTask, getAllTasks, updateTask, deleteTask };
