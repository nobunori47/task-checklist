export type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

export type FilterMode = "all" | "incomplete";
