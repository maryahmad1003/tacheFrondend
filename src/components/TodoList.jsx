import React, { useState, useEffect } from 'react';
import { Plus, LogOut, User, CheckSquare } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { TaskItem } from './TaskItem';
import { TaskForm } from './TaskForm';
import { usePagination } from './Hookpagi';

export const TodoList = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [quickAddTitle, setQuickAddTitle] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 4;

  // Mock data - replace with API calls
  useEffect(() => {
    const mockTasks = [
      {
        id: 1,
        title: 'Finaliser le projet React',
        description: "Terminer l'interface utilisateur et les tests",
        etat: 'EN_COURS',
        user_id: user?.id || 1
      },
      {
        id: 2,
        title: 'Réviser pour l\'examen',
        description: 'Étudier les chapitres 5 à 8',
        etat: 'A_FAIRE',
        user_id: user?.id || 1
      },
      {
        id: 3,
        title: 'Présentation client',
        description: null,
        etat: 'TERMINE',
        user_id: user?.id || 1
      }
    ];
    setTasks(mockTasks);
  }, [user]);

  useEffect(() => {
    if (filter === 'ALL') {
      setFilteredTasks(tasks);
    } else {
      setFilteredTasks(tasks.filter(task => task.etat === filter));
    }
  }, [tasks, filter]);

  useEffect(() => {
    fetch("http://localhost:3000/api/tache/", 
      {
        method: "GET",
      }
    )
    .then({})
  })

  const quickAddTask = () => {
    if (!quickAddTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: quickAddTitle.trim(),
      description: undefined,
      etat: 'A_FAIRE',
      user_id: user?.id || 1
    };

    setTasks(prev => [newTask, ...prev]);
    setQuickAddTitle('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      quickAddTask();
    }
  };

  const handleAddTask = (taskData) => {
    if (editingTask) {
      setTasks(prev => prev.map(task =>
        task.id === editingTask.id
          ? { ...task, ...taskData }
          : task
      ));
      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now(),
        user_id: user?.id || 1,
        ...taskData
      };
      setTasks(prev => [newTask, ...prev]);
    }
  };

  const handleUpdateStatus = (taskId, newStatus) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId ? { ...task, etat: newStatus } : task
    ));
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const getFilterCounts = () => {
    return {
      all: tasks.length,
      todo: tasks.filter(t => t.etat === 'A_FAIRE').length,
      inProgress: tasks.filter(t => t.etat === 'EN_COURS').length,
      completed: tasks.filter(t => t.etat === 'TERMINE').length
    };
  };

  const counts = getFilterCounts();
  const { pages } = usePagination({
    total: filteredTasks.length,
    pageSize,
    currentPage: page
  });
  const paginatedTasks = filteredTasks.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <CheckSquare className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">MA TODO LIST</h1>
                <p className="text-purple-100 text-sm">
                  Bienvenue
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2">
                <User className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">
                  {user?.role}
                </span>
              </div>
              <button
                onClick={logout}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors duration-200"
                title="Se déconnecter"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20">
          <div className="flex gap-3">
            <input
              type="text"
              value={quickAddTitle}
              onChange={(e) => setQuickAddTitle(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ajouter une tâche..."
              className="flex-1 bg-white/20 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
            />
            <button
              onClick={quickAddTask}
              disabled={!quickAddTitle.trim()}
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-medium hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Ajouter
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div
            onClick={() => setFilter('ALL')}
            className={`bg-white/10 backdrop-blur-md rounded-xl p-4 border cursor-pointer transition-all duration-200 ${
              filter === 'ALL' ? 'border-white ring-2 ring-white/50' : 'border-white/20 hover:bg-white/20'
            }`}
          >
            <div className="text-2xl font-bold text-white">{counts.all}</div>
            <div className="text-white/80 text-sm">Total</div>
          </div>
          <div
            onClick={() => setFilter('A_FAIRE')}
            className={`bg-white/10 backdrop-blur-md rounded-xl p-4 border cursor-pointer transition-all duration-200 ${
              filter === 'A_FAIRE' ? 'border-white ring-2 ring-white/50' : 'border-white/20 hover:bg-white/20'
            }`}
          >
            <div className="text-2xl font-bold text-white">{counts.todo}</div>
            <div className="text-white/80 text-sm">À faire</div>
          </div>
          <div
            onClick={() => setFilter('EN_COURS')}
            className={`bg-white/10 backdrop-blur-md rounded-xl p-4 border cursor-pointer transition-all duration-200 ${
              filter === 'EN_COURS' ? 'border-white ring-2 ring-white/50' : 'border-white/20 hover:bg-white/20'
            }`}
          >
            <div className="text-2xl font-bold text-white">{counts.inProgress}</div>
            <div className="text-white/80 text-sm">En cours</div>
          </div>
          <div
            onClick={() => setFilter('TERMINE')}
            className={`bg-white/10 backdrop-blur-md rounded-xl p-4 border cursor-pointer transition-all duration-200 ${
              filter === 'TERMINE' ? 'border-white ring-2 ring-white/50' : 'border-white/20 hover:bg-white/20'
            }`}
          >
            <div className="text-2xl font-bold text-white">{counts.completed}</div>
            <div className="text-white/80 text-sm">Terminé</div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-white">
            {filter === 'ALL' ? 'Toutes les tâches' : `Tâches: ${filter.replace('_', ' ').toLowerCase()}`}
          </h2>
          <button
            onClick={() => {
              setEditingTask(null);
              setIsFormOpen(true);
            }}
            className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 transition duration-200 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Nouvelle tâche
          </button>
        </div>

        <div className="space-y-4">
          {paginatedTasks.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 text-center border border-white/20">
              <CheckSquare className="w-16 h-16 text-white/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                {filter === 'ALL' ? 'Aucune tâche' : `Aucune tâche ${filter.replace('_', ' ').toLowerCase()}`}
              </h3>
              <p className="text-white/70">
                {filter === 'ALL'
                  ? 'Commencez par ajouter votre première tâche!'
                  : 'Il n\'y a aucune tâche dans cette catégorie.'}
              </p>
            </div>
          ) : (
            paginatedTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onUpdateStatus={handleUpdateStatus}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </div>
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-3 py-1 rounded border border-white/30 bg-white/10 text-white hover:bg-white/20 disabled:opacity-50"
          >
            &lt;
          </button>
          {pages.map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded border transition ${
                page === p
                  ? "bg-orange-400 text-white font-bold border-orange-400"
                  : "bg-white text-purple-700 border-white hover:bg-orange-100"
              }`}
              style={{ minWidth: 40 }}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === pages.length}
            className="px-3 py-1 rounded border border-white/30 bg-white/10 text-white hover:bg-white/20 disabled:opacity-50"
          >
            &gt;
          </button>
        </div>
      </div>

      <TaskForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleAddTask}
        editingTask={editingTask}
      />
    </div>
  );
};
