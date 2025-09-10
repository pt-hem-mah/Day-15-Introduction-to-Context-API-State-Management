import React from "react";
import TaskItem from "./TaskItem";
import { Task } from "./App";

type TaskListProps = {
  tasks: Task[];
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  startEditTask: (id: number, text: string) => void;
};

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  toggleTask,
  deleteTask,
  startEditTask,
}) => {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          startEditTask={startEditTask}
        />
      ))}
    </ul>
  );
};

export default TaskList;
