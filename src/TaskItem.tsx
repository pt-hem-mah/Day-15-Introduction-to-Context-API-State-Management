import React from "react";
import { Task } from "./App";

type TaskItemProps = {
  task: Task;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  startEditTask: (id: number, text: string) => void;
};

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  toggleTask,
  deleteTask,
  startEditTask,
}) => {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {/* Task text */}
      <span>{task.text}</span>

      {/* Edit button */}
      <button
        className="edit-btn"
        onClick={() => startEditTask(task.id, task.text)}
      >
        ✏️
      </button>

      {/* Delete button */}
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        ❌
      </button>
    </li>
  );
};

export default TaskItem;
