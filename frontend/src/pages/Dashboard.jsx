import React, { useState, useEffect, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';
import { taskAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import StatsBar from '../components/StatsBar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import ConfirmModal from '../components/ConfirmModal';

export default function Dashboard() {
  const { user } = useAuth();

  // Data
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);

  // Filters / search / sort
  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [priority, setPriority] = useState('');

  // Modals
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [savingTask, setSavingTask] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(null); // taskId | 'completed'
  const [deleting, setDeleting] = useState(false);

  const searchTimer = useRef(null);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search
  useEffect(() => {
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(searchTimer.current);
  }, [search]);

  const fetchTasks = useCallback(async () => {
    setTasksLoading(true);
    try {
      const params = { sort };
      if (activeFilter !== 'all') params.status = activeFilter;
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
      if (priority) params.priority = priority;
      const { data } = await taskAPI.getAll(params);
      setTasks(data.tasks);
    } catch (err) {
      toast.error('Failed to load tasks');
    } finally {
      setTasksLoading(false);
    }
  }, [activeFilter, debouncedSearch, sort, priority]);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const { data } = await taskAPI.getStats();
      setStats(data.stats);
    } catch {
      // silent
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);
  useEffect(() => { fetchStats(); }, [fetchStats]);

  const refresh = () => { fetchTasks(); fetchStats(); };

  // Sidebar counts
  const sidebarCounts = {
    all: stats?.total ?? 0,
    pending: stats?.pending ?? 0,
    completed: stats?.completed ?? 0
  };

  // CREATE / EDIT
  const openCreate = () => { setEditingTask(null); setShowTaskModal(true); };
  const openEdit = (task) => { setEditingTask(task); setShowTaskModal(true); };
  const closeModal = () => { setShowTaskModal(false); setEditingTask(null); };

  const handleSaveTask = async (formData) => {
    setSavingTask(true);
    try {
      if (editingTask) {
        await taskAPI.update(editingTask._id, formData);
        toast.success('Task updated!');
      } else {
        await taskAPI.create(formData);
        toast.success('Task created!');
      }
      closeModal();
      refresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSavingTask(false);
    }
  };

  // TOGGLE
  const handleToggle = async (id) => {
    try {
      const { data } = await taskAPI.toggle(id);
      toast.success(data.message);
      refresh();
    } catch {
      toast.error('Failed to update task');
    }
  };

  // DELETE single
  const handleDeleteConfirm = async () => {
    if (!confirmDelete) return;
    setDeleting(true);
    try {
      if (confirmDelete === 'completed') {
        const { data } = await taskAPI.deleteCompleted();
        toast.success(data.message);
      } else {
        await taskAPI.delete(confirmDelete);
        toast.success('Task deleted');
      }
      refresh();
    } catch {
      toast.error('Failed to delete');
    } finally {
      setDeleting(false);
      setConfirmDelete(null);
    }
  };

  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="dashboard">
      <Sidebar
        activeFilter={activeFilter}
        onFilterChange={(f) => { setActiveFilter(f); setSearch(''); }}
        counts={sidebarCounts}
      />

      <main className="main">
        {/* Page header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">{greeting}, {user?.name?.split(' ')[0]} 👋</h1>
            <p className="page-subtitle">Here's what's on your plate today.</p>
          </div>
          <button className="btn btn-primary" onClick={openCreate}>
            + New Task
          </button>
        </div>

        {/* Stats */}
        <StatsBar stats={stats} loading={statsLoading} />

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder="Search tasks…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select className="toolbar-select" value={priority} onChange={e => setPriority(e.target.value)}>
            <option value="">All Priorities</option>
            <option value="High">🔴 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>

          <select className="toolbar-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="newest">↓ Newest</option>
            <option value="oldest">↑ Oldest</option>
            <option value="priority">⚡ Priority</option>
            <option value="dueDate">📅 Due Date</option>
          </select>

          {stats?.completed > 0 && (
            <button
              className="btn btn-danger"
              onClick={() => setConfirmDelete('completed')}
              title="Delete all completed tasks"
            >
              🗑 Clear Completed
            </button>
          )}
        </div>

        {/* Tasks */}
        <div className="tasks-header">
          <span className="tasks-title">
            {activeFilter === 'all' ? 'All Tasks' :
             activeFilter === 'completed' ? 'Completed Tasks' : 'Pending Tasks'}
          </span>
          <span className="tasks-count">
            {tasksLoading ? '…' : `${tasks.length} task${tasks.length !== 1 ? 's' : ''}`}
          </span>
        </div>

        {tasksLoading ? (
          <div className="loading-container"><div className="spinner" /></div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              {debouncedSearch ? '🔍' : activeFilter === 'completed' ? '🎉' : '📋'}
            </div>
            <h3 className="empty-title">
              {debouncedSearch ? 'No results found' :
               activeFilter === 'completed' ? 'No completed tasks yet' : 'No tasks here'}
            </h3>
            <p className="empty-desc">
              {debouncedSearch
                ? `No tasks match "${debouncedSearch}"`
                : activeFilter === 'all'
                  ? 'Create your first task to get started!'
                  : 'Switch to All Tasks to add some.'}
            </p>
          </div>
        ) : (
          <div className="task-list">
            {tasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={handleToggle}
                onEdit={openEdit}
                onDelete={(id) => setConfirmDelete(id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Task Modal */}
      {showTaskModal && (
        <TaskModal
          task={editingTask}
          onClose={closeModal}
          onSave={handleSaveTask}
          loading={savingTask}
        />
      )}

      {/* Confirm delete modal */}
      {confirmDelete && (
        <ConfirmModal
          title={confirmDelete === 'completed' ? 'Clear Completed Tasks' : 'Delete Task'}
          message={
            confirmDelete === 'completed'
              ? 'This will permanently delete all completed tasks. This action cannot be undone.'
              : 'Are you sure you want to delete this task? This action cannot be undone.'
          }
          onConfirm={handleDeleteConfirm}
          onClose={() => setConfirmDelete(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
