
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
  reminder?: number; // timestamp em ms
  notified?: boolean; // controle para não repetir notificação
}

export interface MotivationalResponse {
  message: string;
  emoji: string;
}
