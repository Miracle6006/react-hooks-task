// src/components/TaskItem.jsx
import React from 'react';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 12px',
        border: '1px solid #ddd',
        borderRadius: 6,
        marginBottom: 8,
        background: task.done ? '#f0f0f0' : '#fff',
        opacity: task.done ? 0.7 : 1,
      }}
    >
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => onToggle(task.id)}
            aria-label={`Mark ${task.title} as ${task.done ? 'not done' : 'done'}`}
          />
          <div>
           <div style={{ fontWeight: 600, color: 'black' }}>{task.title}</div>
            {task.description && <div style={{ fontSize: 13, color: '#555' }}>{task.description}</div>}
            <div style={{ fontSize: 12, color: '#777', marginTop: 4 }}>
              Priority: {task.priority} • Created: {new Date(task.createdAt).toLocaleString()}
            </div>
          </div>
        </div>
      </div>
      <div style={{ marginLeft: 12 }}>
        <button onClick={() => onDelete(task.id)} style={{ padding: '6px 8px' }}>
          Delete
        </button>
      </div>
    </div>
  );
}
