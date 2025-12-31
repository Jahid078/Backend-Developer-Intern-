import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const navigate = useNavigate();
    const role = localStorage.getItem('role');

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (err) {
            if (err.response?.status === 401) {
                navigate('/');
            }
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/');
    };

    const createTask = async (e) => {
        e.preventDefault();
        try {
            await api.post('/tasks', { title, description });
            setTitle('');
            setDescription('');
            fetchTasks();
        } catch (err) {
            alert('Error creating task');
        }
    };

    const deleteTask = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/tasks/${id}`);
            fetchTasks();
        } catch (err) {
            alert('Error deleting task');
        }
    };

    // Simple status toggle for demo
    const toggleStatus = async (task) => {
        try {
            await api.put(`/tasks/${task._id}`, { status: task.status === 'pending' ? 'completed' : 'pending' });
            fetchTasks();
        } catch (err) {
            alert('Error updating task');
        }
    };

    return (
        <div className="container">
            <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Dashboard ({role})</h1>
                <button onClick={handleLogout} style={{ background: '#ff4444' }}>Logout</button>
            </nav>

            <div className="task-form">
                <h3>Add New Task</h3>
                <form onSubmit={createTask}>
                    <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
                    <button type="submit">Add Task</button>
                </form>
            </div>

            <div className="task-list">
                <h3>Your Tasks</h3>
                {tasks.length === 0 ? <p>No tasks found.</p> : (
                    <ul>
                        {tasks.map(task => (
                            <li key={task._id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                                <h4>{task.title} <span style={{ fontSize: '0.8em', background: task.status === 'completed' ? '#4caf50' : '#ff9800', padding: '2px 5px', borderRadius: '3px', color: 'white' }}>{task.status}</span></h4>
                                <p>{task.description}</p>
                                <small>User: {task.userId.username || 'Me'}</small> <br />
                                <button onClick={() => toggleStatus(task)}>Toggle Status</button>
                                <button onClick={() => deleteTask(task._id)} style={{ background: '#ff4444', marginLeft: '5px' }}>Delete</button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
