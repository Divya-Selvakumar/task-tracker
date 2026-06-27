import React, { useEffect, useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  // Fetch tasks
  useEffect(() => {
    fetch('/tasks')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error(err));
  }, []);

  // Add task
  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch('/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    const newTask = await res.json();
    setTasks([...tasks, newTask]);
    setTitle('');
  };

  // Toggle completion
  const toggleTask = async (id, completed) => {
    const res = await fetch(`/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !completed })
    });
    const updated = await res.json();
    setTasks(tasks.map(t => t.id === id ? updated : t));
  };

  // Delete task
  const deleteTask = async (id) => {
    await fetch(`/tasks/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div style={{
      fontFamily: 'Segoe UI, sans-serif',
      background: 'linear-gradient(to right, #f0f4f8, #e8f0fe)',
      minHeight: '100vh',
      padding: '40px'
    }}>
      <header style={{
        backgroundColor: '#4CAF50',
        color: 'white',
        padding: '15px 30px',
        borderRadius: '10px',
        textAlign: 'center',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0 }}>📋 Task Tracker Dashboard</h1>
        <p style={{ fontSize: '18px', marginTop: '5px' }}>
          Total Tasks: {tasks.length} | Completed: {tasks.filter(t => t.completed).length}
        </p>
      </header>

      <form onSubmit={addTask} style={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: '30px'
      }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter new task..."
          style={{
            padding: '12px',
            width: '300px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontSize: '16px'
          }}
        />
        <button type="submit" style={{
          marginLeft: '10px',
          padding: '12px 20px',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: '#4CAF50',
          color: 'white',
          fontSize: '16px',
          cursor: 'pointer'
        }}>
          Add Task
        </button>
      </form>

      <ul style={{
        listStyle: 'none',
        padding: 0,
        maxWidth: '600px',
        margin: '40px auto 0'
      }}>
        {tasks.map(task => (
          <li key={task.id} style={{
            background: '#fff',
            marginBottom: '15px',
            padding: '15px 20px',
            borderRadius: '10px',
            boxShadow: '0 3px 6px rgba(0,0,0,0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? '#888' : '#333',
              fontSize: '17px'
            }}>
              {task.title}
            </span>
            <div>
              <button onClick={() => toggleTask(task.id, task.completed)} style={{
                marginRight: '10px',
                padding: '6px 12px',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: task.completed ? '#ff9800' : '#2196F3',
                color: 'white',
                cursor: 'pointer'
              }}>
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button onClick={() => deleteTask(task.id)} style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: '#f44336',
                color: 'white',
                cursor: 'pointer'
              }}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
