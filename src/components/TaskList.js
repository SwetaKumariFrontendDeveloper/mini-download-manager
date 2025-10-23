import React from "react";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onAction, onOpen }) {
  if (!tasks.length) {
    return <div className="p-8 text-center text-slate-500">No tasks found.</div>;
  }
  return (
    <div className="space-y-3">
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} onAction={onAction} onOpen={onOpen} />
      ))}
    </div>
  );
}
