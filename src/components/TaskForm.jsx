// src/components/TaskForm.jsx
import React, { useState } from 'react';

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [error, setError] = useState('');

  const reset = () => {
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title cannot be empty');
      return;
    }
    const newTask = {
      id: Date.now(), // simple unique id
      title: title.trim(),
      description: description.trim(),
      priority,
      done: false,
      createdAt: new Date().toISOString(),
    };
    onAddTask(newTask);
    reset();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
      <div>
        <input
          aria-label="Task title"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '8px', width: '60%', marginRight: 8 }}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} style={{ padding: 8, marginRight: 8 }}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button type="submit" style={{ padding: '8px 12px' }}>Add Task</button>
      </div>

      <div style={{ marginTop: 8 }}>
        <input
          aria-label="Task description"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: '8px', width: '80%' }}
        />
      </div>

      {error && <div role="alert" style={{ color: 'crimson', marginTop: 8 }}>{error}</div>}
    </form>
  );
}
