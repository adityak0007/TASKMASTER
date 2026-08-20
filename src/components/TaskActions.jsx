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
      // 💡 THE ULTIMATE GRID OVERRIDE (Forces absolute balance on widescreen desktops)
      className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center justify-between w-full mb-6"
    >
      {/* Left side actions (Buttons Grid Block) */}
      <div className="flex flex-wrap items-center gap-2 justify-start order-2 md:order-1">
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

      {/* Right side action (Search Input - Forced to Align Symmetrically) */}
      <div className="w-full flex justify-between order-1 md:order-2">
        <div className="w-full md:max-w-xs">
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={onSearchChange}
            className="w-full"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default TaskActions;
