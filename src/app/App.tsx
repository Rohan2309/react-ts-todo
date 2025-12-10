import React, { useState } from "react";
import TaskList from "../components/task/TaskList";
import FilterBar from "../components/ui/FilterBar";
import ThemeToggle from "../components/ui/ThemeToggle";
import { TaskProvider, useTasks } from "./context/TaskContext";
import { ThemeProvider } from "./context/ThemeContext";

// ---------------------------
// Add Task Form Component
// ---------------------------
function AddTaskForm() {
  const { dispatch } = useTasks();
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now().toString(),
        text,
        completed: false
      },
    });

    setText(""); // Clear input
  }

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-2 mt-3">
      <input
        className="todo-input"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn btn-primary" type="submit">
        Add
      </button>
    </form>
  );
}

// ---------------------------
// Main App Component
// ---------------------------
export default function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <div className="container py-5">
          <div className="todo-card p-4">
            
            <h1>My Tasks</h1>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Add Task */}
            <AddTaskForm />

            {/* Filters */}
            <FilterBar />

            {/* Tasks */}
            <TaskList />

          </div>
        </div>
      </TaskProvider>
    </ThemeProvider>
  );
}
