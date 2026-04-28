import { TasksContextProvider } from "../../context/tasks-context";
import TaskList from "../task-list/task-list";

export const Dashboard = () => {
    return (
        <div>
            <h2>Main Dashboard</h2>
            <TasksContextProvider>
                <TaskList />
            </TasksContextProvider>
        </div>
    );
};
