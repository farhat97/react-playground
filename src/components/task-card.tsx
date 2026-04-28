import type { Task } from "../types/tasks";
import '../styles/task-card.css';

export const TaskCard = ({id, name, description}: Task) => {
    console.log('task = ', name, description);
    return (
        <div className="task-card">
            <span>{name}</span>
            <br />
            <span>{description}</span>
            <div>
                <input type="button" value="edit" />
                <input type="button" value="delete" />
            </div>
        </div>
    )
};
