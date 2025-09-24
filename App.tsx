
import React, { useState, useMemo, useEffect } from 'react';
import type { Routine, CompletionLog } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import RoutineTracker from './components/RoutineTracker';
import ProgressView from './components/ProgressView';
import AISuggestions from './components/AISuggestions';
import RoutineEditor from './components/RoutineEditor';
import { PlusIcon, EditIcon } from './components/Icons';
import { getInitialRoutines, getInitialCompletions } from './constants';

const App: React.FC = () => {
  const [routines, setRoutines] = useLocalStorage<Routine[]>('routines', getInitialRoutines());
  const [completionLog, setCompletionLog] = useLocalStorage<CompletionLog>('completionLog', getInitialCompletions());
  const [activeRoutineId, setActiveRoutineId] = useLocalStorage<string | null>('activeRoutineId', routines.length > 0 ? routines[0].id : null);
  
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null);

  useEffect(() => {
    if (!activeRoutineId && routines.length > 0) {
      setActiveRoutineId(routines[0].id);
    }
  }, [routines, activeRoutineId, setActiveRoutineId]);

  const activeRoutine = useMemo(() => {
    return routines.find(r => r.id === activeRoutineId) || null;
  }, [routines, activeRoutineId]);

  const handleSaveRoutine = (routineToSave: Routine) => {
    const index = routines.findIndex(r => r.id === routineToSave.id);
    if (index > -1) {
      const updatedRoutines = [...routines];
      updatedRoutines[index] = routineToSave;
      setRoutines(updatedRoutines);
    } else {
      const newRoutines = [...routines, routineToSave];
      setRoutines(newRoutines);
      if (!activeRoutineId) {
        setActiveRoutineId(routineToSave.id);
      }
    }
    setIsEditorOpen(false);
    setEditingRoutine(null);
  };

  const handleNewRoutine = () => {
    setEditingRoutine({
      id: `routine-${Date.now()}`,
      name: 'New Routine',
      tasks: [],
    });
    setIsEditorOpen(true);
  };
  
  const handleEditRoutine = (routine: Routine) => {
    setEditingRoutine(routine);
    setIsEditorOpen(true);
  };

  const handleDeleteRoutine = (routineId: string) => {
    const updatedRoutines = routines.filter(r => r.id !== routineId);
    setRoutines(updatedRoutines);
    if (activeRoutineId === routineId) {
      setActiveRoutineId(updatedRoutines.length > 0 ? updatedRoutines[0].id : null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white">AI Routine Tracker</h1>
            <p className="text-gray-400 mt-1">Build, track, and optimize your daily habits.</p>
          </div>
          <div className="flex items-center space-x-2 mt-4 sm:mt-0">
             <select
                value={activeRoutineId || ''}
                onChange={(e) => setActiveRoutineId(e.target.value)}
                className="bg-gray-700 text-white rounded-md px-3 py-2 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                aria-label="Select a routine"
              >
                {routines.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
              {activeRoutine && (
                <button onClick={() => handleEditRoutine(activeRoutine)} className="p-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors">
                  <EditIcon className="w-5 h-5"/>
                </button>
              )}
              <button onClick={handleNewRoutine} className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors flex items-center space-x-2">
                <PlusIcon className="w-5 h-5"/>
                <span className="hidden sm:inline">New Routine</span>
              </button>
          </div>
        </header>

        {activeRoutine ? (
          <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <RoutineTracker 
                routine={activeRoutine} 
                completionLog={completionLog}
                setCompletionLog={setCompletionLog}
              />
              <ProgressView routine={activeRoutine} completionLog={completionLog} />
            </div>
            <div className="lg:col-span-1">
              <AISuggestions routine={activeRoutine} completionLog={completionLog} />
            </div>
          </main>
        ) : (
          <div className="text-center py-20 bg-gray-800 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">No Routines Found</h2>
            <p className="text-gray-400 mb-6">Get started by creating your first routine.</p>
            <button onClick={handleNewRoutine} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center mx-auto">
              <PlusIcon className="w-5 h-5 mr-2"/>
              Create a Routine
            </button>
          </div>
        )}

        {isEditorOpen && editingRoutine && (
          <RoutineEditor 
            routine={editingRoutine} 
            onSave={handleSaveRoutine} 
            onClose={() => setIsEditorOpen(false)}
            onDelete={handleDeleteRoutine}
          />
        )}
      </div>
    </div>
  );
};

export default App;
