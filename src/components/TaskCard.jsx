
import React from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { 
  Clock, 
  Calendar, 
  Bell, 
  Trash2, 
  Edit, 
  AlertTriangle 
} from "lucide-react";
import { toggleTaskCompletion, deleteTask } from "@/lib/task-service";
import { useToast } from "@/components/ui/use-toast";

const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const { toast } = useToast();
  
  const handleToggleComplete = () => {
    try {
      const updatedTask = toggleTaskCompletion(task.id);
      if (onToggleComplete) {
        onToggleComplete(updatedTask);
      }
      
      toast({
        title: updatedTask.completed ? "Task Completed" : "Task Reopened",
        description: updatedTask.title,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update task status",
        variant: "destructive",
      });
      console.error("Error toggling task completion:", error);
    }
  };
  
  const handleDelete = () => {
    try {
      deleteTask(task.id);
      if (onDelete) {
        onDelete(task.id);
      }
      
      toast({
        title: "Task Deleted",
        description: "The task has been removed",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
      console.error("Error deleting task:", error);
    }
  };
  
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
  const hasReminder = !!task.reminder;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={`task-card rounded-lg border p-4 shadow-sm bg-card priority-${task.priority} ${
        task.completed ? "opacity-70" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <Checkbox 
          checked={task.completed} 
          onCheckedChange={handleToggleComplete}
          className="mt-1"
        />
        
        <div className="flex-1 space-y-2">
          <div className="flex justify-between items-start">
            <h3 className={`font-medium text-lg ${task.completed ? "line-through text-muted-foreground" : ""}`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-1">
              {task.category && (
                <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                  {task.category}
                </span>
              )}
            </div>
          </div>
          
          {task.description && (
            <p className="text-sm text-muted-foreground">{task.description}</p>
          )}
          
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span className={isOverdue ? "text-destructive font-medium" : ""}>
                  Due: {format(new Date(task.dueDate), "MMM d, yyyy")}
                </span>
                {isOverdue && <AlertTriangle className="h-3 w-3 text-destructive" />}
              </div>
            )}
            
            {task.createdAt && (
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>Created: {format(new Date(task.createdAt), "MMM d, yyyy")}</span>
              </div>
            )}
            
            {hasReminder && (
              <div className="flex items-center gap-1">
                <Bell className="h-3 w-3" />
                <span>Reminder: {format(new Date(task.reminder), "MMM d, yyyy h:mm a")}</span>
              </div>
            )}
          </div>
          
          <div className="flex justify-end gap-2 pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => onEdit(task)}
              className="h-8 px-2"
            >
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
            <Button 
              variant="destructive" 
              size="sm" 
              onClick={handleDelete}
              className="h-8 px-2"
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
