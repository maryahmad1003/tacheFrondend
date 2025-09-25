import React from 'react';
import { Check, Clock, PlayCircle, Edit, Trash2 } from 'lucide-react';

export const TaskItem = ({ task, onUpdateStatus, onEdit, onDelete }) => {
  const getStatusIcon = () => {
    switch (task.etat) {
      case 'A_FAIRE':
        return <Clock className="w-5 h-5 text-gray-400" />;
      case 'EN_COURS':
        return <PlayCircle className="w-5 h-5 text-blue-500" />;
      case 'TERMINE':
        return <Check className="w-5 h-5 text-green-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (task.etat) {
      case 'A_FAIRE':
        return 'border-l-gray-400 bg-gray-50';
      case 'EN_COURS':
        return 'border-l-blue-500 bg-blue-50';
      case 'TERMINE':
        return 'border-l-green-500 bg-green-50';
      default:
        return '';
    }
  };

  const getStatusText = () => {
    switch (task.etat) {
      case 'A_FAIRE':
        return 'À faire';
      case 'EN_COURS':
        return 'En cours';
      case 'TERMINE':
        return 'Terminé';
      default:
        return '';
    }
  };

  return (
    <div className={`bg-white rounded-lg border-l-4 ${getStatusColor()} p-4 shadow-sm hover:shadow-md transition-shadow duration-200`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {getStatusIcon()}
            <h3 className={`font-medium text-lg ${task.etat === 'TERMINE' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
              {task.title}
            </h3>
            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
              {getStatusText()}
            </span>
          </div>
          {task.description && (
            <p className={`text-sm ${task.etat === 'TERMINE' ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
              {task.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors duration-200"
            title="Modifier"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
            title="Supprimer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex gap-2 mt-3">
        {task.etat !== 'A_FAIRE' && (
          <button
            onClick={() => onUpdateStatus(task.id, 'A_FAIRE')}
            className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors duration-200"
          >
            À faire
          </button>
        )}
        {task.etat !== 'EN_COURS' && (
          <button
            onClick={() => onUpdateStatus(task.id, 'EN_COURS')}
            className="text-xs px-3 py-1 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors duration-200"
          >
            En cours
          </button>
        )}
        {task.etat !== 'TERMINE' && (
          <button
            onClick={() => onUpdateStatus(task.id, 'TERMINE')}
            className="text-xs px-3 py-1 bg-green-100 text-green-600 rounded-full hover:bg-green-200 transition-colors duration-200"
          >
            Terminé
          </button>
        )}
      </div>
    </div>
  );
};
