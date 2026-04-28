import { useEffect } from "react";
import { useTasks } from "../../hooks/useTasks";

function TaskList() {
  const { tasks } = useTasks();

  useEffect(() => {
    // fetch tasks
    console.log('test = ', tasks);
  }, [tasks]);

  return (
    <div>
      <h3>Task List</h3>
      <ul>{tasks.map(task => <li key={task.id}>{task.name}</li>)}</ul>
    </div>
  );
};

export default TaskList;
