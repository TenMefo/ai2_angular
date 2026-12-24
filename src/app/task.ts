export interface Task {
  id: number;
  title: string;
  deadline: string | null;
  completed: boolean;
  archived: boolean;
}

export type NewTask = Omit<Task, 'id'>;
