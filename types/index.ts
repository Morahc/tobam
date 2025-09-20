export type Task = {
  id: string;
  name: string;
  description: string;
  progress: number;
  dueDate: string;
  assignTo?: User[];
  taskItems: TaskItem[]
  comments: number;
  attachments: number;
}

type User = {
  id: string;
  name: string;
  image: string
}

type TaskItem = {
  id: string
  description: string;
  completed: boolean;
}