
import type { Routine, CompletionLog } from './types';

export const getInitialRoutines = (): Routine[] => [
  {
    id: 'routine-1',
    name: 'Morning Power-Up',
    tasks: [
      { id: 'task-1-1', name: 'Make bed' },
      { id: 'task-1-2', name: 'Drink a glass of water' },
      { id: 'task-1-3', name: '5 minutes of stretching' },
      { id: 'task-1-4', name: 'Review daily goals' },
    ],
  },
  {
    id: 'routine-2',
    name: 'Evening Wind-Down',
    tasks: [
      { id: 'task-2-1', name: 'Read for 15 minutes' },
      { id: 'task-2-2', name: 'Tidy up workspace' },
      { id: 'task-2-3', name: 'Plan tomorrow' },
      { id: 'task-2-4', name: 'No screens 30 mins before bed' },
    ],
  },
];

// Add some fake past data for demonstration
export const getInitialCompletions = (): CompletionLog => {
    const log: CompletionLog = {};
    const today = new Date();
    const tasks = [...getInitialRoutines()[0].tasks, ...getInitialRoutines()[1].tasks];

    tasks.forEach(task => {
        log[task.id] = [];
        for (let i = 1; i < 30; i++) {
            if (Math.random() > 0.4) { // ~60% completion rate
                const d = new Date(today);
                d.setDate(d.getDate() - i);
                log[task.id].push(d.toISOString().split('T')[0]);
            }
        }
    });

    return log;
};
