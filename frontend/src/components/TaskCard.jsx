import React from 'react';
import { format, isPast, isToday } from 'date-fns';

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const priorityClass = task.priority?.toLowerCase();

  const getDueLabel = () => {
    if (!task.dueDate) return null;
    const d = new Date(task.dueDate);
    if (isToday(d)) return { text: 'Due today', overdue: false };
    if (!task.completed && isPast(d)) return { text: `Overdue · ${format(d, 'MMM d')}`, overdue: true };
    return { text: format(d, 'MMM d, yyyy'), overdue: false };
  };

  const due = getDueLabel();

  return (
    <div className={`task-card priority-${priorityClass} ${task.completed ? 'completed' : ''}`}>
      {/* Checkbox */}
      <button
        className={`task-check ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task._id)}
        title={task.completed ? 'Mark as pending' : 'Mark as completed'}
        aria-label="Toggle completion"
      />

      {/* Body */}
      <div className="task-body">
        <p className="task-title">{task.title}</p>
        {task.description && <p className="task-desc">{task.description}</p>}
        <div className="task-meta">
          <span className={`priority-badge ${priorityClass}`}>{task.priority}</span>
          {due && (
            <span className={`task-due ${due.overdue ? 'overdue' : ''}`}>
              📅 {due.text}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="task-actions">
        <button className="btn btn-ghost" onClick={() => onEdit(task)} title="Edit task" aria-label="Edit">
          ✏️
        </button>
        <button className="btn btn-ghost" onClick={() => onDelete(task._id)} title="Delete task" aria-label="Delete">
          🗑️
        </button>
      </div>
    </div>
  );
}
