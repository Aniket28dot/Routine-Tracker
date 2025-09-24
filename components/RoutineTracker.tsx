
import React from 'react';
import type { Routine, CompletionLog, Task } from '../types';
import { CheckIcon } from './Icons';

interface RoutineTrackerProps {
  routine: Routine;
  completionLog: CompletionLog;
  setCompletionLog: React.Dispatch<React.SetStateAction<CompletionLog>>;
}

const RoutineTracker: React.FC<RoutineTrackerProps> = ({ routine, completionLog, setCompletionLog }) => {
  const today = new Date().toISOString().split('T')[0];

  const isCompletedToday = (taskId: string) => {
    return completionLog[taskId]?.includes(today) ?? false;
  };

  const handleToggleTask = (taskId: string) => {
    setCompletionLog(prevLog => {
      const newLog = { ...prevLog };
      const taskCompletions = newLog[taskId] ? [...newLog[taskId]] : [];
      const todayIndex = taskCompletions.indexOf(today);

      if (todayIndex > -1) {
        taskCompletions.splice(todayIndex, 1);
      } else {
        taskCompletions.push(today);
      }

      newLog[taskId] = taskCompletions;
      return newLog;
    });
  };

  const completedCount = routine.tasks.filter(task => isCompletedToday(task.id)).length;
  const totalCount = routine.tasks.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-2">Today's Routine: <span className="text-indigo-400">{routine.name}</span></h2>
      <p className="text-gray-400 mb-4">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <div className="w-full bg-gray-700 rounded-full h-2.5 mb-6">
        <div className="bg-green-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
      </div>

      <div className="space-y-3">
        {routine.tasks.length > 0 ? (
          routine.tasks.map((task: Task) => (
            <div
              key={task.id}
              onClick={() => handleToggleTask(task.id)}
              className={`flex items-center p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                isCompletedToday(task.id) ? 'bg-green-500/20 border-green-500' : 'bg-gray-700 hover:bg-gray-600 border-gray-600'
              } border-2`}
            >
              <div
                className={`w-6 h-6 rounded-md flex-shrink-0 mr-4 flex items-center justify-center border-2 ${
                  isCompletedToday(task.id) ? 'bg-green-500 border-green-400' : 'border-gray-500'
                }`}
              >
                {isCompletedToday(task.id) && <CheckIcon className="w-4 h-4 text-white" />}
              </div>
              <span className={`font-medium ${isCompletedToday(task.id) ? 'line-through text-gray-400' : 'text-gray-200'}`}>{task.name}</span>
            </div>
          ))
        ) : (
            <p className="text-gray-400 text-center py-4">This routine has no tasks. Edit it to add some!</p>
        )}
      </div>
    </div>
  );
};

export default RoutineTracker;
