import React from 'react';
import { motion } from 'framer-motion';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';

const FilterSelect = ({ id, label, value, onValueChange, placeholder, items }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger id={id}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

const TaskFilters = ({
  showFilters,
  filterPriority,
  setFilterPriority,
  filterCategory,
  setFilterCategory,
  filterStatus,
  setFilterStatus,
  resetFilters,
}) => {
  if (!showFilters) return null;

  const priorityItems = [
    { value: '', label: 'All priorities' },
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ];

  const categoryItems = [
    { value: '', label: 'All categories' },
    { value: 'general', label: 'General' },
    { value: 'work', label: 'Work' },
    { value: 'personal', label: 'Personal' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'health', label: 'Health' },
  ];

  const statusItems = [
    { value: '', label: 'All tasks' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'dueToday', label: 'Due Today' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="glass-effect rounded-lg p-4 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4"
    >
      <FilterSelect
        id="filterPriority"
        label="Priority"
        value={filterPriority}
        onValueChange={setFilterPriority}
        placeholder="All priorities"
        items={priorityItems}
      />
      <FilterSelect
        id="filterCategory"
        label="Category"
        value={filterCategory}
        onValueChange={setFilterCategory}
        placeholder="All categories"
        items={categoryItems}
      />
      <FilterSelect
        id="filterStatus"
        label="Status"
        value={filterStatus}
        onValueChange={setFilterStatus}
        placeholder="All tasks"
        items={statusItems}
      />
      <div className="flex items-end">
        <Button onClick={resetFilters} variant="outline" className="w-full">
          Reset Filters
        </Button>
      </div>
    </motion.div>
  );
};

export default TaskFilters;