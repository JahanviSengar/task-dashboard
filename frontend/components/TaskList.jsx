'use client';

import { useState, useEffect, useMemo } from 'react';
import { tasksApi } from '@/services/api';
import { getErrorMessage } from '@/utils/errorHandler';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

const STATUS_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [crudError, setCrudError] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchTasks = () => {
    setLoading(true);
    setFetchError(null);
    setCrudError(null);
    tasksApi
      .getAll()
      .then((res) => setTasks(res.data))
      .catch((err) => setFetchError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesSearch = !search || t.title?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = !statusFilter || t.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  const handleCreate = (data) => {
    setCrudError(null);
    return tasksApi.create(data)
      .then(() => {
        fetchTasks();
        setShowForm(false);
      })
      .catch((err) => setCrudError(getErrorMessage(err)));
  };

  const handleUpdate = (id, data) => {
    setCrudError(null);
    return tasksApi.update(id, data)
      .then(() => {
        fetchTasks();
        setEditingId(null);
      })
      .catch((err) => setCrudError(getErrorMessage(err)));
  };

  const handleStatusToggle = (id, data) => {
    return tasksApi.update(id, data).then(fetchTasks).catch((err) => setCrudError(getErrorMessage(err)));
  };

  const handleDelete = (id) => {
    if (confirm('Delete this task?')) {
      setCrudError(null);
      tasksApi.delete(id)
        .then(fetchTasks)
        .catch((err) => setCrudError(getErrorMessage(err)));
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-4 py-12">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
        <p className="text-sm text-slate-500">Loading tasks...</p>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="text-red-600">{fetchError}</p>
        <button
          onClick={fetchTasks}
          className="mt-4 rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {crudError && (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm text-red-600">{crudError}</p>
          <button
            onClick={() => setCrudError(null)}
            className="text-red-600 hover:text-red-800"
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          + New Task
        </button>
      </div>

      {showForm && (
        <TaskForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
          submitLabel="Create"
        />
      )}

      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 py-12 text-center text-slate-500">
            {tasks.length === 0 ? 'No tasks yet. Create one!' : 'No tasks match your search.'}
          </p>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              isEditing={editingId === task._id}
              onEdit={() => setEditingId(task._id)}
              onSave={(data) => handleUpdate(task._id, data)}
              onCancel={() => setEditingId(null)}
              onDelete={() => handleDelete(task._id)}
              onStatusToggle={handleStatusToggle}
            />
          ))
        )}
      </div>
    </div>
  );
}
