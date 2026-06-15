import { useState, useEffect, useCallback } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './api';
import './App.css';

const PRIORITIES = ['low', 'medium', 'high'];

const emptyForm = { title: '', description: '', priority: 'medium' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editId) {
        const updated = await updateTask(editId, form);
        setTasks(tasks.map((t) => (t._id === editId ? updated : t)));
        setEditId(null);
      } else {
        const created = await createTask(form);
        setTasks([created, ...tasks]);
      }
      setForm(emptyForm);
    } catch (e) {
      setError(e.message);
    }
  };

  const handleEdit = (task) => {
    setEditId(task._id);
    setForm({ title: task.title, description: task.description || '', priority: task.priority });
  };

  const handleToggle = async (task) => {
    try {
      const updated = await updateTask(task._id, { completed: !task.completed });
      setTasks(tasks.map((t) => (t._id === task._id ? updated : t)));
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (e) {
      setError(e.message);
    }
  };

  const handleCancel = () => { setEditId(null); setForm(emptyForm); };

  return (
    <div className="app">
      <header>
        <h1>Task Manager</h1>
        <p>A MERN Stack App deployed on Microsoft Azure</p>
      </header>

      <main>
        <section className="form-section">
          <h2>{editId ? 'Edit Task' : 'New Task'}</h2>
          {error && <div className="error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Task title *"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Description (optional)"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
            />
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)} priority</option>
              ))}
            </select>
            <div className="form-actions">
              <button type="submit">{editId ? 'Update' : 'Add Task'}</button>
              {editId && <button type="button" className="cancel" onClick={handleCancel}>Cancel</button>}
            </div>
          </form>
        </section>

        <section className="tasks-section">
          <h2>Tasks ({tasks.filter((t) => !t.completed).length} pending)</h2>
          {loading ? (
            <p className="empty">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add one above!</p>
          ) : (
            <ul className="task-list">
              {tasks.map((task) => (
                <li key={task._id} className={`task-item ${task.completed ? 'done' : ''} priority-${task.priority}`}>
                  <div className="task-main">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggle(task)}
                    />
                    <div className="task-text">
                      <span className="task-title">{task.title}</span>
                      {task.description && <span className="task-desc">{task.description}</span>}
                    </div>
                    <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                  </div>
                  <div className="task-actions">
                    <button onClick={() => handleEdit(task)} disabled={task.completed}>Edit</button>
                    <button className="delete" onClick={() => handleDelete(task._id)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
