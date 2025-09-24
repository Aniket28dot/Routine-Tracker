
export interface Task {
  id: string;
  name: string;
}

export interface Routine {
  id: string;
  name: string;
  tasks: Task[];
}

export interface CompletionLog {
  [taskId: string]: string[]; // Array of ISO date strings (e.g., "2023-10-27")
}

export interface AISuggestion {
  analysis: string;
  suggestion_title: string;
  suggestion_details: string;
}
