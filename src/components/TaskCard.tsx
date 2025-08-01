import { useState } from 'react';
import { Calendar, Clock, Flag, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { Task, TaskPriority, TaskStatus } from '@/types/task';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox } from '@/components/ui/checkbox';

interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const priorityColors: Record<TaskPriority, string> = {
  low: 'bg-task-low',
  medium: 'bg-task-medium', 
  high: 'bg-task-high',
  urgent: 'bg-task-urgent'
};

const statusColors: Record<TaskStatus, string> = {
  pending: 'bg-muted',
  'in-progress': 'bg-primary',
  completed: 'bg-task-completed'
};

export const TaskCard = ({ task, onStatusChange, onEdit, onDelete }: TaskCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const isCompleted = task.status === 'completed';
  const isOverdue = new Date(task.dueDate) < new Date() && !isCompleted;

  const handleStatusToggle = () => {
    const newStatus: TaskStatus = isCompleted ? 'pending' : 'completed';
    onStatusChange(task.id, newStatus);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className={`bg-card rounded-lg border p-4 transition-all duration-200 hover:shadow-md ${
      isCompleted ? 'opacity-70' : ''
    } ${isOverdue ? 'border-l-4 border-l-task-urgent' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <Checkbox
            checked={isCompleted}
            onCheckedChange={handleStatusToggle}
            className="mt-1"
          />
          
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold text-sm ${
              isCompleted ? 'line-through text-muted-foreground' : ''
            }`}>
              {task.title}
            </h3>
            
            {task.description && (
              <p className={`text-sm mt-1 ${
                isCompleted ? 'line-through text-muted-foreground' : 'text-muted-foreground'
              } ${!isExpanded ? 'line-clamp-2' : ''}`}>
                {task.description}
              </p>
            )}
            
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span className={isOverdue ? 'text-task-urgent font-medium' : ''}>
                  {formatDate(task.dueDate)}
                </span>
              </div>
              
              {isOverdue && (
                <div className="flex items-center gap-1 text-xs text-task-urgent">
                  <Clock className="w-3 h-3" />
                  <span className="font-medium">Overdue</span>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2 mt-2">
              <Badge 
                variant="secondary" 
                className={`${priorityColors[task.priority]} text-white text-xs`}
              >
                <Flag className="w-3 h-3 mr-1" />
                {task.priority}
              </Badge>
              
              <Badge 
                variant="outline" 
                className={`${statusColors[task.status]} text-white text-xs border-0`}
              >
                {task.status.replace('-', ' ')}
              </Badge>
            </div>
          </div>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(task)}>
              <Edit2 className="w-4 h-4 mr-2" />
              Edit Task
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => onDelete(task.id)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Task
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};