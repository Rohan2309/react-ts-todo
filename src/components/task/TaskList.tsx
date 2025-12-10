import React from "react";
import { useTasks } from "../../app/context/TaskContext";
import TaskItem from "./TaskItem";
import { DragDropContext, Droppable, DropResult } from "@hello-pangea/dnd";

export default function TaskList() {
  const { getFilteredTasks, dispatch } = useTasks();
  const tasks = getFilteredTasks(); // <-- IMPORTANT: Use filtered tasks

  function onDragEnd(result: DropResult) {
    if (!result.destination) return;
    dispatch({ type: "REORDER", payload: result });
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="tasks">
        {(provided) => (
          <ul
            className="task-list list-group mt-3"
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task: any, index: number) => (
              <TaskItem key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
    </DragDropContext>
  );
}
