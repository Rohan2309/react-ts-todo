import React from "react";
import { useTasks } from "../../app/context/TaskContext";

export default function FilterBar() {
  const { filter, setFilter } = useTasks();

  return (
    <div className="filters mt-3 d-flex gap-2">

      <button
        className={`btn btn-outline-secondary ${filter === "all" ? "active" : ""}`}
        onClick={() => setFilter("all")}
      >
        All
      </button>

      <button
        className={`btn btn-outline-secondary ${filter === "active" ? "active" : ""}`}
        onClick={() => setFilter("active")}
      >
        Active
      </button>

      <button
        className={`btn btn-outline-secondary ${filter === "completed" ? "active" : ""}`}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>

    </div>
  );
}
