// src/hooks/useTasks.js
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'react_hooks_tasks_v1';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setTasks(parsed);
      }
    } catch (err) {
      console.error('Failed to load tasks from localStorage', err);
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error('Failed to save tasks to localStorage', err);
    }
  }, [tasks]);

  // API helpers
  const addTask = (task) => {
    // Expect task = { id, title, description?, priority?, done: false }
    setTasks(prev => [task, ...prev]);
  };

  const toggleTaskDone = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return { tasks, addTask, toggleTaskDone, deleteTask, setTasks };
}
