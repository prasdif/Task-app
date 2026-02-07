import { useEffect, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import TaskModal from '../components/TaskModal';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const fetchTasks = async () => {
        try {
            const { data } = await api.get('/tasks');
            setTasks(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            await api.delete(`/tasks/${id}`);
            // Optimistically update UI
            setTasks(prev => prev.filter(t => t._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || 'Delete failed');
        }
    };

    const handleSave = async (taskData) => {
        try {
            if (editingTask) {
                const { data } = await api.put(`/tasks/${editingTask._id}`, taskData);
                // Update specific task in list
                setTasks(prev => prev.map(t => t._id === editingTask._id ? data : t));
            } else {
                const { data } = await api.post('/tasks', taskData);
                // Add new task
                setTasks(prev => [...prev, data]);
            }
            setIsModalOpen(false);
            setEditingTask(null);
        } catch (err) {
            alert(err.response?.data?.message || 'Save failed');
        }
    };

    const openEdit = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const openCreate = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    if (loading) return <div className="text-center mt-4">Loading tasks...</div>;

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="flex justify-between mb-4" style={{ alignItems: 'center' }}>
                    <h2>Tasks Dashboard</h2>
                    <button onClick={openCreate}>+ New Task</button>
                </div>

                <div className="task-grid">
                    {tasks.map(task => {
                        // Determine createdBy ID handling populated vs raw ID
                        const creatorId = task.createdBy?._id || task.createdBy;
                        const creatorEmail = task.createdBy?.email || 'Unknown';

                        // Check permissions: Owner or Admin
                        const canEdit = user.role === 'admin' || user.id === creatorId;
                        const canDelete = user.role === 'admin' || user.id === creatorId; // Prompt requirement: Admin or Owner

                        return (
                            <div key={task._id} className="glass task-card">
                                <div>
                                    <div className="task-header">
                                        <h3 className="task-title">{task.title}</h3>
                                        <span className="text-sm" style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                                            {new Date(task.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="task-desc">{task.description}</p>
                                </div>

                                <div className="flex justify-between mt-4" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                                    <span className="text-sm" style={{ fontStyle: 'italic', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                        By: {creatorEmail}
                                    </span>
                                    <div className="flex" style={{ gap: '0.5rem' }}>
                                        {canEdit && (
                                            <button className="secondary" onClick={() => openEdit(task)} style={{ padding: '0.3em 0.8em', fontSize: '0.8rem' }}>Edit</button>
                                        )}
                                        {canDelete && (
                                            <button className="danger" onClick={() => handleDelete(task._id)} style={{ padding: '0.3em 0.8em', fontSize: '0.8rem' }}>Delete</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {tasks.length === 0 && (
                        <div className="glass" style={{ gridColumn: '1/-1', padding: '2rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '1.2rem' }}>No tasks found.</p>
                            <button onClick={openCreate} className="mt-4">Create your first task</button>
                        </div>
                    )}
                </div>
            </div>

            {isModalOpen && (
                <TaskModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                    task={editingTask}
                />
            )}
        </div>
    );
};

export default Dashboard;
