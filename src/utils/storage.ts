
export function loadTasks() {
  return JSON.parse(localStorage.getItem("tasks") || "[]");
}
export function saveTasks(tasks: any[]) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
