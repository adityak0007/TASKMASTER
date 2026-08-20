import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Filter, Bell } from 'lucide-react';

const TaskActions = ({
  onAddTask,
  onToggleFilters,
  onOpenSettings,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6 w-full"
    >
      {/* Left side actions (Buttons) */}
      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-start">
        <Button onClick={onAddTask} className="gap-1">
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
        <Button variant="outline" onClick={onToggleFilters} className="gap-1">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
        <Button variant="outline" onClick={onOpenSettings} className="gap-1">
          <Bell className="h-4 w-4" />
          Notifications
        </Button>
      </div>

      {/* Right side action (Search Input - Perfectly Balanced) */}
      <div className="w-full sm:max-w-xs">
        <Input
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={onSearchChange}
          className="w-full"
        />
      </div>
    </motion.div>
  );
};

export default TaskActions;
