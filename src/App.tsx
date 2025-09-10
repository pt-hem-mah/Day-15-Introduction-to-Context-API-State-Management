import React, { useState, useContext } from "react";
import TaskList from "./TaskList";
import { ThemeContext } from "./ThemeContext";
import "./App.css";

export type Task = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [editId, setEditId] = useState<number | null>(null);

  // Add or Update task
  const addOrUpdateTask = () => {
    if (newTask.trim() === "") return;

    if (editId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editId ? { ...task, text: newTask } : task
        )
      );
      setEditId(null);
    } else {
      const task: Task = {
        id: Date.now(),
        text: newTask,
        completed: false,
      };
      setTasks([...tasks, task]);
    }
    setNewTask("");
  };

  // Toggle complete
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editId === id) {
      setEditId(null);
      setNewTask("");
    }
  };

  // Edit task
  const startEditTask = (id: number, text: string) => {
    setEditId(id);
    setNewTask(text);
  };

  // Filtered tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className={`todo-container ${theme}`}>
      <h1>📝 To-Do App</h1>

      <button className="theme-btn" onClick={toggleTheme}>
        Toggle {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      {/* Input */}
      <div className="input-section">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a task..."
        />
        <button onClick={addOrUpdateTask}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "active" ? "active" : ""}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {/* Task List */}
      <TaskList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        startEditTask={startEditTask}
      />

      {tasks.length === 0 && <p className="empty">No tasks yet. Add one! 🚀</p>}
    </div>
  );
}

export default App;
