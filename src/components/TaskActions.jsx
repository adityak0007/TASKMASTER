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
      // 💡 THE FIX: Changed to justify-start and gap-3/gap-4 to group them tightly together
      className="flex flex-wrap justify-start items-center gap-3 sm:gap-4 mb-6 w-full"
    >
      {/* Action Buttons Group */}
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

      {/* Search Input Group (Sits right next to the notifications button now) */}
      <div className="w-full sm:w-64">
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
