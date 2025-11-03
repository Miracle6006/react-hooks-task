// src/App.jsx
import React, { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';
import useTasks from './hooks/useTasks';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { tasks, addTask, toggleTaskDone, deleteTask } = useTasks();

  return (
    <div style={{ maxWidth: 800, margin: '32px auto', padding: 16 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>Personal Task Manager</h1>
        <div>
          <button onClick={toggleTheme} style={{ padding: '8px 12px' }}>
            Switch to {theme === 'light' ? 'dark' : 'light'} theme
          </button>
        </div>
      </header>

      <TaskForm onAddTask={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTaskDone} onDelete={deleteTask} />
    </div>
  );
}
