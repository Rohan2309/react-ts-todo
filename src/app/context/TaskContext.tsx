import React, {
  createContext,
  useReducer,
  useContext,
  useEffect,
  useState,
} from "react";
import { taskReducer } from "../../utils/reducer";
import { loadTasks, saveTasks } from "../../utils/storage";

const TaskContext = createContext<any>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  // Load tasks from localStorage on first render
  const [tasks, dispatch] = useReducer(taskReducer, [], () => loadTasks());

  // Store currently selected filter: all | active | completed
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  // Persist tasks whenever tasks change
  useEffect(() => saveTasks(tasks), [tasks]);

  // Utility function used by TaskList to display filtered tasks
  function getFilteredTasks() {
    switch (filter) {
      case "active":
        return tasks.filter((t) => !t.completed);
      case "completed":
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        dispatch,
        filter,
        setFilter,
        getFilteredTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);
