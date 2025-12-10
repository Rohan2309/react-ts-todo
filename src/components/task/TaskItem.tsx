
import React, { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { useTasks } from "../../app/context/TaskContext";
import { motion } from "framer-motion";

export default function TaskItem({ task, index }: any) {
  const { dispatch } = useTasks();
  const [edit, setEdit] = useState(false);
  const [val, setVal] = useState(task.text);

  function save() {
    setEdit(false);
    dispatch({ type: "EDIT", payload: { id: task.id, text: val } });
  }

  return (
    <Draggable draggableId={task.id} index={index}>
      {(p) => (
        <motion.li
          ref={p.innerRef}
          {...p.draggableProps}
          {...p.dragHandleProps}
          className="list-group-item d-flex justify-content-between"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => dispatch({ type: "TOGGLE", payload: task.id })}
              className="me-2"
            />

            {edit ? (
              <input
                value={val}
                onChange={(e) => setVal(e.target.value)}
                onBlur={save}
                onKeyDown={(e) => e.key === "Enter" && save()}
                autoFocus
              />
            ) : (
              <span onDoubleClick={() => setEdit(true)} className={task.completed ? "completed" : ""}>
                {task.text}
              </span>
            )}
          </div>

          <button className="btn btn-sm text-danger" onClick={() => dispatch({ type: "DELETE", payload: task.id })}>
            🗑
          </button>
        </motion.li>
      )}
    </Draggable>
  );
}
