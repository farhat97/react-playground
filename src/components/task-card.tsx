
export type Task = {
    id: number;
    name: string;
    description: string;
};

export const TaskCard = ({name, description}: Task) => {
    console.log('task = ', name, description);
    return (
        <div>
            <span>Task Name</span>
            <span>Task description</span>
            <div>
                <input type="button" value="edit" />
                <input type="button" value="delete" />
            </div>
        </div>
    )
};
