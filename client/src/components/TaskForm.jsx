import { useState, useEffect } from "react";

export default function TaskForm({ addTask, editTask }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");
  const [date, setDate] = useState(() => {
    return new Date().toISOString().split("T")[0]; // ✅ today's date
  });

  useEffect(() => {
    if (editTask) {
      setText(editTask.text);
      setPriority(editTask.priority);
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTask({ text, priority, date });
    setText("");
    setPriority("Low");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-6">
      <div>
        <label className="text-sm font-medium text-slate-600">Task</label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          className="mt-1 w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Enter your task..."
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-600">Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="mt-1 w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-600">Due Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="mt-1 w-full border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      <button
        type="submit" 
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
      >
        {editTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}
