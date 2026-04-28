import { useEffect, useState } from "react";
import type { Task } from "../components/task-card";

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
      const timer = setTimeout(() => {
        setTasks([
          {
            id: 1,
            name: "task 1",
            description: "task 1 description",
          },
          {
            id: 2,
            name: "task 2",
            description: "task 2 description",
          }
        ])
      }, 2000);

      return () => clearTimeout(timer);
    }, []);

    return { tasks };
}
