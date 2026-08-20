
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import TaskCard from "@/components/TaskCard";

const TaskList = ({ tasks, onEditTask, onDeleteTask, onToggleComplete }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-10"
      >
        <p className="text-muted-foreground">No tasks found</p>
      </motion.div>
    );
  }

  return (
    <AnimatePresence>
      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </div>
    </AnimatePresence>
  );
};

export default TaskList;
