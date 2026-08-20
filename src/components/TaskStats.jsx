import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ label, value, colorClass, icon }) => (
  <div className="glass-effect rounded-lg p-4 text-center">
    {icon && <div className={`mx-auto mb-2 text-2xl ${colorClass}`}>{icon}</div>}
    <div className={`text-3xl font-bold ${colorClass} mb-1`}>{value}</div>
    <div className="text-sm text-muted-foreground">{label}</div>
  </div>
);

const TaskStats = ({ stats, showStats }) => {
  if (!showStats) return null;

  const statItems = [
    { label: "Total Tasks", value: stats.total, colorClass: "text-primary" },
    { label: "Completed", value: stats.completed, colorClass: "text-success" },
    { label: "Overdue", value: stats.overdue, colorClass: "text-destructive" },
    { label: "Due Today", value: stats.dueToday, colorClass: "text-warning" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
    >
      {statItems.map((item, index) => (
        <StatCard key={index} label={item.label} value={item.value} colorClass={item.colorClass} />
      ))}
    </motion.div>
  );
};

export default TaskStats;