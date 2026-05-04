import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  deleteTask,
  toggleComplete,
  setEditTask,
}) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 text-slate-500">
        No tasks yet. Add one above 👆
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          setEditTask={setEditTask}
        />
      ))}
    </div>
  );
}
