import { Trash2, Pencil, Check } from "lucide-react";

export default function TaskItem({
  task,
  deleteTask,
  toggleComplete,
  setEditTask,
}) {
  return (
    <div className="flex justify-between items-center p-4 rounded-xl border border-slate-200 hover:shadow-sm transition bg-white">
      <div>
        <p
          className={`font-medium ${task.completed ? "line-through text-slate-400" : ""}`}
        >
          {task.text}
        </p>
        <span className="text-xs text-slate-500">{task.priority}</span>
        <p className="text-xs text-slate-400">{task.date}</p>{" "}
      </div>

      <div className="flex gap-3 text-slate-500">
        <Check
          className="cursor-pointer hover:text-green-600"
          onClick={() => toggleComplete(task.id)}
        />
        <Pencil
          className="cursor-pointer hover:text-blue-600"
          onClick={() => setEditTask(task)}
        />
        <Trash2
          className="cursor-pointer hover:text-red-600"
          onClick={() => deleteTask(task.id)}
        />
      </div>
    </div>
  );
}
