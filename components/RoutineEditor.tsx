
import React, { useState, useEffect } from 'react';
import type { Routine, Task } from '../types';
import { PlusIcon, TrashIcon } from './Icons';

interface RoutineEditorProps {
  routine: Routine;
  onSave: (routine: Routine) => void;
  onClose: () => void;
  onDelete: (routineId: string) => void;
}

const RoutineEditor: React.FC<RoutineEditorProps> = ({ routine, onSave, onClose, onDelete }) => {
  const [editedRoutine, setEditedRoutine] = useState<Routine>(routine);
  const [newTaskName, setNewTaskName] = useState('');

  useEffect(() => {
    setEditedRoutine(routine);
  }, [routine]);
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditedRoutine({ ...editedRoutine, name: e.target.value });
  };
  
  const handleTaskNameChange = (taskId: string, newName: string) => {
    const updatedTasks = editedRoutine.tasks.map(task => 
      task.id === taskId ? { ...task, name: newName } : task
    );
    setEditedRoutine({ ...editedRoutine, tasks: updatedTasks });
  };
  
  const handleAddTask = () => {
    if (newTaskName.trim() === '') return;
    const newTask: Task = {
      id: `task-${Date.now()}`,
      name: newTaskName.trim(),
    };
    setEditedRoutine({ ...editedRoutine, tasks: [...editedRoutine.tasks, newTask] });
    setNewTaskName('');
  };

  const handleRemoveTask = (taskId: string) => {
    const updatedTasks = editedRoutine.tasks.filter(task => task.id !== taskId);
    setEditedRoutine({ ...editedRoutine, tasks: updatedTasks });
  };

  const handleSave = () => {
    onSave(editedRoutine);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete the "${editedRoutine.name}" routine?`)) {
      onDelete(editedRoutine.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-lg p-6 animate-fade-in-up">
        <h2 className="text-2xl font-bold mb-4">Edit Routine</h2>
        
        <div className="mb-4">
          <label htmlFor="routine-name" className="block text-sm font-medium text-gray-400 mb-1">Routine Name</label>
          <input
            id="routine-name"
            type="text"
            value={editedRoutine.name}
            onChange={handleNameChange}
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <h3 className="text-lg font-semibold mb-2">Tasks</h3>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {editedRoutine.tasks.map(task => (
            <div key={task.id} className="flex items-center space-x-2">
              <input
                type="text"
                value={task.name}
                onChange={(e) => handleTaskNameChange(task.id, e.target.value)}
                className="flex-grow bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              <button onClick={() => handleRemoveTask(task.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-700 rounded-md">
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-2 mt-4">
          <input
            type="text"
            value={newTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
            placeholder="Add new task..."
            className="flex-grow bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <button onClick={handleAddTask} className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-md">
            <PlusIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 flex justify-between items-center">
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-400 font-semibold"
          >
            Delete Routine
          </button>
          <div className="space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-md font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-md font-semibold"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutineEditor;
