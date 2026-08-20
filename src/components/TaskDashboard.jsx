import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import TaskStats from "@/components/TaskStats";
import TaskActions from "@/components/TaskActions";
import TaskFilters from "@/components/TaskFilters";
import NotificationSettingsDialog from "@/components/NotificationSettingsDialog";

import {
  getTasks,
  getTasksDueToday,
  getOverdueTasks,
} from "@/lib/task-service";
import {
  initAudioElements,
  showTaskReminder,
  playNotificationSound,
  playSirenSound,
  stopSirenSound,
  checkNotificationPermission,
} from "@/lib/notification-service";

const TaskDashboard = () => {
  const { toast } = useToast();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [notificationVolume, setNotificationVolume] = useState(50);
  const [sirenVolume, setSirenVolume] = useState(70);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [sirenEnabled, setSirenEnabled] = useState(true);

  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    overdue: 0,
    dueToday: 0,
    highPriority: 0,
  });
  const [showStats] = useState(true);


  const loadTasks = useCallback(() => {
    try {
      const loadedTasks = getTasks();
      setTasks(loadedTasks);
    } catch (error) {
      console.error("Error loading tasks:", error);
      toast({
        title: "Error",
        description: "Failed to load tasks",
        variant: "destructive",
      });
    }
  }, [toast]);

  const applyFilters = useCallback(() => {
    let result = [...tasks];
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          (task.description && task.description.toLowerCase().includes(query))
      );
    }
    if (filterPriority) {
      result = result.filter((task) => task.priority === filterPriority);
    }
    if (filterCategory) {
      result = result.filter((task) => task.category === filterCategory);
    }
    if (filterStatus === "completed") {
      result = result.filter((task) => task.completed);
    } else if (filterStatus === "active") {
      result = result.filter((task) => !task.completed);
    } else if (filterStatus === "overdue") {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      result = result.filter((task) => {
        if (!task.dueDate || task.completed) return false;
        const dueDate = new Date(task.dueDate); dueDate.setHours(0, 0, 0, 0);
        return dueDate < today;
      });
    } else if (filterStatus === "dueToday") {
      const today = new Date().toISOString().split("T")[0];
      result = result.filter((task) => {
        if (!task.dueDate) return false;
        return task.dueDate === today && !task.completed;
      });
    }
    result.sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (a.dueDate && b.dueDate) return new Date(a.dueDate) - new Date(b.dueDate);
      if (a.dueDate && !b.dueDate) return -1;
      if (!a.dueDate && b.dueDate) return 1;
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
    setFilteredTasks(result);
  }, [tasks, searchQuery, filterPriority, filterCategory, filterStatus]);

  const updateStats = useCallback(() => {
    const completed = tasks.filter((task) => task.completed).length;
    const overdue = getOverdueTasks().length;
    const dueToday = getTasksDueToday().length;
    const highPriority = tasks.filter(
      (task) => task.priority === "high" && !task.completed
    ).length;
    setStats({ total: tasks.length, completed, overdue, dueToday, highPriority });
  }, [tasks]);
  
  const checkReminders = useCallback(() => {
    if (!notificationsEnabled) return;
    const now = new Date();
    const tasksToRemind = tasks.filter((task) => {
      if (!task.reminder || task.completed || task.reminderProcessed) return false;
      const reminderTime = new Date(task.reminder);
      const timeDiff = Math.abs(reminderTime.getTime() - now.getTime());
      return timeDiff <= 60000; // within 1 minute
    });

    tasksToRemind.forEach((task) => {
      showTaskReminder(task);
      const updatedTasks = tasks.map((t) =>
        t.id === task.id ? { ...t, reminderProcessed: true } : t
      );
      setTasks(updatedTasks); // This will persist the reminderProcessed flag
    });
  }, [notificationsEnabled, tasks, setTasks]);


  useEffect(() => {
    loadTasks();
    initAudioElements();
    checkNotificationPermission();
    const reminderInterval = setInterval(checkReminders, 60000);
    return () => {
      clearInterval(reminderInterval);
      stopSirenSound();
    };
  }, [loadTasks, checkReminders]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  useEffect(() => {
    updateStats();
  }, [updateStats]);


  const handleAddTask = () => {
    setCurrentTask(null);
    setIsAddTaskOpen(true);
  };

  const handleEditTask = (task) => {
    setCurrentTask(task);
    setIsEditTaskOpen(true);
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const handleToggleComplete = (updatedTask) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  const handleSaveTask = () => {
    loadTasks();
    setIsAddTaskOpen(false);
    setIsEditTaskOpen(false);
  };

  const testNotificationSound = () => {
    playNotificationSound();
    toast({ title: "Test Notification", description: "This is a test notification sound" });
  };

  const testSirenSound = () => {
    if(sirenEnabled){
      playSirenSound(3000);
      toast({ title: "Test Siren", description: "This is a test siren sound (3 seconds)" });
    } else {
       toast({ title: "Siren Disabled", description: "Enable siren in settings to test.", variant: "destructive" });
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setFilterPriority("");
    setFilterCategory("");
    setFilterStatus("");
  };

  return (
    <div className="container mx-auto py-6 px-4 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center"
      >
        <h1 className="text-4xl font-bold gradient-heading mb-2">TaskMaster</h1>
        <p className="text-muted-foreground">
          Manage your tasks with reminders and notifications
        </p>
      </motion.div>

      <TaskStats stats={stats} showStats={showStats} />

      <TaskActions
        onAddTask={handleAddTask}
        onToggleFilters={() => setShowFilters(!showFilters)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(e) => setSearchQuery(e.target.value)}
      />

      <TaskFilters
        showFilters={showFilters}
        filterPriority={filterPriority}
        setFilterPriority={setFilterPriority}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        resetFilters={resetFilters}
      />

      <TaskList
        tasks={filteredTasks}
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
        onToggleComplete={handleToggleComplete}
      />

      <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add New Task</DialogTitle></DialogHeader>
          <TaskForm onSave={handleSaveTask} onCancel={() => setIsAddTaskOpen(false)} />
        </DialogContent>
      </Dialog>

      <Dialog open={isEditTaskOpen} onOpenChange={setIsEditTaskOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit Task</DialogTitle></DialogHeader>
          <TaskForm
            existingTask={currentTask}
            onSave={handleSaveTask}
            onCancel={() => setIsEditTaskOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <NotificationSettingsDialog
        isOpen={isSettingsOpen}
        onOpenChange={setIsSettingsOpen}
        notificationsEnabled={notificationsEnabled}
        setNotificationsEnabled={setNotificationsEnabled}
        notificationVolume={notificationVolume}
        setNotificationVolume={setNotificationVolume}
        testNotificationSound={testNotificationSound}
        sirenEnabled={sirenEnabled}
        setSirenEnabled={setSirenEnabled}
        sirenVolume={sirenVolume}
        setSirenVolume={setSirenVolume}
        testSirenSound={testSirenSound}
      />
    </div>
  );
};

export default TaskDashboard;