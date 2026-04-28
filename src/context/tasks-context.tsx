import { createContext, useContext, useState, type ReactNode } from "react";
import type { Task } from "../types/tasks";

type TasksContextValue = {
  tasks: Task[];
  addTaskList: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  removeTask: (taskId: number) => void;
  editTask: (taskId: number, name?: string, description?: string) => void;
};

export const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksContextProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTaskList = (tasks: Task[]) => {
    setTasks(() => tasks);
  };

  const addTask = (task: Task) => {
    setTasks((prev) => [...prev, task]);
  };

  const removeTask = (taskId: number) => {
    setTasks((prev) => prev.filter(t => t.id !== taskId));
  };

  const editTask = (taskId: number, name?: string, description?: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              ...(name !== undefined && { name }),
              ...(description !== undefined && { description }),
            }
          : task
      )
    );
  };

  return (
    <TasksContext.Provider value={{tasks, addTaskList, addTask, removeTask, editTask}}>
      { children }
    </TasksContext.Provider>
  );
};

export function useTasksContext() {
  const context = useContext(TasksContext);
  if (!context) throw new Error("useTasksContext must be used within a TasksContext Provider");
  return context;
};