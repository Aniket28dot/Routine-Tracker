
import React, { useState } from 'react';
import type { Routine, CompletionLog, AISuggestion } from '../types';
import { getRoutineSuggestions } from '../services/geminiService';
import { SparklesIcon } from './Icons';

interface AISuggestionsProps {
  routine: Routine;
  completionLog: CompletionLog;
}

const AISuggestions: React.FC<AISuggestionsProps> = ({ routine, completionLog }) => {
  const [suggestion, setSuggestion] = useState<AISuggestion | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchSuggestion = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestion(null);
    try {
      const result = await getRoutineSuggestions(routine, completionLog);
      setSuggestion(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white">AI Coach</h2>
        <SparklesIcon className="w-6 h-6 text-indigo-400" />
      </div>
      <p className="text-gray-400 mb-4">
        Get personalized suggestions from our AI coach to improve your routine and consistency.
      </p>

      <button
        onClick={handleFetchSuggestion}
        disabled={isLoading}
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-indigo-800 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
          </>
        ) : 'Get Suggestion'}
      </button>

      {error && <p className="mt-4 text-red-400 text-center">{error}</p>}
      
      {suggestion && (
        <div className="mt-6 bg-gray-700 p-4 rounded-lg border border-gray-600 animate-fade-in">
          <h3 className="font-bold text-lg text-indigo-300">{suggestion.suggestion_title}</h3>
          <p className="text-sm text-gray-400 italic mt-1 mb-3">{suggestion.analysis}</p>
          <p className="text-gray-200">{suggestion.suggestion_details}</p>
        </div>
      )}
    </div>
  );
};

export default AISuggestions;
