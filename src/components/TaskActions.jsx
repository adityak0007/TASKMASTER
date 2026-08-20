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
      className="flex flex-wrap justify-between items-center gap-4 mb-6"
    >
      <div className="flex items-center gap-2">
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
      <div className="relative w-full md:w-auto">
        <Input
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={onSearchChange}
          className="w-full md:w-64"
        />
      </div>
    </motion.div>
  );
};

export default TaskActions;