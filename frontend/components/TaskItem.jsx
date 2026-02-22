'use client';

import { useState } from 'react';
import TaskForm from './TaskForm';

const STATUS_BADGE = {
  todo: 'bg-amber-100 text-amber-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  done: 'bg-emerald-100 text-emerald-800',
};

const STATUS_ORDER = ['todo', 'in-progress', 'done'];

const PRIORITY_BADGE = {
  low: 'text-slate-500',
  medium: 'text-indigo-600',
  high: 'text-red-600 font-medium',
};

export default function TaskItem({ task, isEditing, onEdit, onSave, onCancel, onDelete, onStatusToggle }) {
  const [showDelete, setShowDelete] = useState(false);
  const [toggling, setToggling] = useState(false);

  const handleStatusToggle = () => {
    const idx = STATUS_ORDER.indexOf(task.status || 'todo');
    const nextStatus = STATUS_ORDER[(idx + 1) % STATUS_ORDER.length];
    setToggling(true);
    onStatusToggle(task._id, { status: nextStatus })
      .finally(() => setToggling(false));
  };

  if (isEditing) {
    return (
      <TaskForm
        initial={task}
        onSubmit={onSave}
        onCancel={onCancel}
        submitLabel="Save"
      />
    );
  }

  return (
    <div
      className="group flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
      onMouseEnter={() => setShowDelete(true)}
      onMouseLeave={() => setShowDelete(false)}
    >
      <div className="min-w-0 flex-1">
        <h4 className="font-medium text-slate-800">{task.title}</h4>
        {task.description && (
          <p className="mt-1 text-sm text-slate-500 line-clamp-2">{task.description}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleStatusToggle}
            disabled={toggling}
            className={`cursor-pointer rounded-full px-2 py-0.5 text-xs transition-opacity hover:opacity-80 disabled:opacity-50 ${STATUS_BADGE[task.status] || 'bg-slate-100 text-slate-600'}`}
          >
            {toggling ? '...' : (task.status || 'todo')}
          </button>
          <span className={`text-xs ${PRIORITY_BADGE[task.priority] || ''}`}>
            {task.priority || 'medium'}
          </span>
          {task.dueDate && (
            <span className="text-xs text-slate-400">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button
          onClick={onEdit}
          className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
        >
          Edit
        </button>
        {showDelete && (
          <button
            onClick={onDelete}
            className="rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
