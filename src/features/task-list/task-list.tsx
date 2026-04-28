import { useEffect } from "react";
import { useTasks } from "../../hooks/useTasks";
import { TaskCard } from "../../components/task-card";
import { useTasksContext } from "../../context/tasks-context";
import type { Task } from "../../types/tasks";

function TaskList() {
  const { tasksResponse } = useTasks();
  const { tasks, addTaskList, addTask } = useTasksContext();

  useEffect(() => {
    // fetch tasks
    console.log('test = ', tasksResponse);
    addTaskList(tasksResponse);
  }, [tasksResponse]);

  const addTestTask = () => {
    console.log('adding test task');

    const testTask: Task = {
      id: 3,
      name: 'New test task',
      description: 'time for bed'
    };

    addTask(testTask);
  };

  return (
    <div>
      <h3>Task List</h3>
      <div style={{display: "inline-table",  margin: '30px'}}>
        {
          tasks.map(task => (
            <TaskCard 
              id={task.id}
              name={task.name}
              description={task.description}
            />
          ))
        }
      </div>
      <input type="button" value="Add Task" onClick={addTestTask} />
    </div>
  );
};

export default TaskList;
