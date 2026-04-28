import { useEffect, useState } from "react";
import type { Task } from "../types/tasks";

export function useTasks() {
    const [tasksResponse, setTasksResponse] = useState<Task[]>([]);

    useEffect(() => {
      const timer = setTimeout(() => {
        setTasksResponse([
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

    return { tasksResponse };
}
