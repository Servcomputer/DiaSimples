
export interface User {
  id: string;
  name: string;
  email: string;
  picture: string;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface MotivationalResponse {
  message: string;
  emoji: string;
}
