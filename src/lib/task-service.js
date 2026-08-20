
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

// Get tasks from localStorage
export const getTasks = () => {
  const tasks = localStorage.getItem('tasks');
  return tasks ? JSON.parse(tasks) : [];
};

// Save tasks to localStorage
export const saveTasks = (tasks) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

// Add a new task
export const addTask = (task) => {
  const tasks = getTasks();
  const newTask = {
    id: uuidv4(),
    title: task.title,
    description: task.description,
    priority: task.priority || 'medium',
    dueDate: task.dueDate || null,
    reminder: task.reminder || null,
    completed: false,
    createdAt: new Date().toISOString(),
    category: task.category || 'general'
  };
  
  const updatedTasks = [...tasks, newTask];
  saveTasks(updatedTasks);
  return newTask;
};

// Update an existing task
export const updateTask = (taskId, updatedTask) => {
  const tasks = getTasks();
  const taskIndex = tasks.findIndex(task => task.id === taskId);
  
  if (taskIndex !== -1) {
    tasks[taskIndex] = { ...tasks[taskIndex], ...updatedTask };
    saveTasks(tasks);
    return tasks[taskIndex];
  }
  
  return null;
};

// Delete a task
export const deleteTask = (taskId) => {
  const tasks = getTasks();
  const updatedTasks = tasks.filter(task => task.id !== taskId);
  saveTasks(updatedTasks);
};

// Toggle task completion status
export const toggleTaskCompletion = (taskId) => {
  const tasks = getTasks();
  const taskIndex = tasks.findIndex(task => task.id === taskId);
  
  if (taskIndex !== -1) {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    saveTasks(tasks);
    return tasks[taskIndex];
  }
  
  return null;
};

// Get tasks due today
export const getTasksDueToday = () => {
  const tasks = getTasks();
  const today = format(new Date(), 'yyyy-MM-dd');
  
  return tasks.filter(task => {
    if (!task.dueDate) return false;
    return format(new Date(task.dueDate), 'yyyy-MM-dd') === today && !task.completed;
  });
};

// Get tasks with upcoming reminders
export const getTasksWithReminders = () => {
  const tasks = getTasks();
  const now = new Date();
  
  return tasks.filter(task => {
    if (!task.reminder || task.completed) return false;
    const reminderTime = new Date(task.reminder);
    return reminderTime > now && reminderTime - now <= 1000 * 60 * 60; // Within the next hour
  });
};

// Get overdue tasks
export const getOverdueTasks = () => {
  const tasks = getTasks();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return tasks.filter(task => {
    if (!task.dueDate || task.completed) return false;
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  });
};

// Get tasks by category
export const getTasksByCategory = (category) => {
  const tasks = getTasks();
  return tasks.filter(task => task.category === category);
};

// Get tasks by priority
export const getTasksByPriority = (priority) => {
  const tasks = getTasks();
  return tasks.filter(task => task.priority === priority);
};
