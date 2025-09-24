
import React from 'react';
import type { Routine, CompletionLog } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ProgressViewProps {
  routine: Routine;
  completionLog: CompletionLog;
}

const ProgressView: React.FC<ProgressViewProps> = ({ routine, completionLog }) => {
  const processDataForChart = () => {
    const data: { name: string; completed: number }[] = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

      let completedCount = 0;
      routine.tasks.forEach(task => {
        if (completionLog[task.id]?.includes(dateString)) {
          completedCount++;
        }
      });
      
      data.push({ name: dayName, completed: completedCount });
    }
    return data;
  };
  
  const weeklyData = processDataForChart();

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-4">Weekly Consistency</h2>
      {routine.tasks.length > 0 ? (
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart
              data={weeklyData}
              margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#4b4b4b" />
              <XAxis dataKey="name" stroke="#a0a0a0" />
              <YAxis allowDecimals={false} stroke="#a0a0a0" domain={[0, routine.tasks.length]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e1e1e',
                  borderColor: '#4b4b4b'
                }}
                labelStyle={{ color: '#e0e0e0' }}
              />
              <Legend wrapperStyle={{ color: '#e0e0e0' }} />
              <Bar dataKey="completed" fill="#4f46e5" name="Tasks Completed" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
         <p className="text-gray-400 text-center py-10">Add tasks to your routine to see progress here.</p>
      )}
    </div>
  );
};

export default ProgressView;
