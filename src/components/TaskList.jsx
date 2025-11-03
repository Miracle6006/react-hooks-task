// src/components/TaskList.jsx
import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (!tasks.length) {
    return <div style={{ color: '#666', marginTop: 12 }}>No tasks yet — add your first task above.</div>;
  }

  return (
    <div style={{ marginTop: 12 }}>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}
