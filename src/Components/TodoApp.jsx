import { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (task.trim() === "") return; // Prevent empty tasks
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const handleDelete = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const handleToggleComplete = (index) => {
    const newTasks = tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasks(newTasks);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Todo App</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleAddTask}
          className={`px-4 py-2 rounded text-white ${
            task.trim() === ""
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
          disabled={task.trim() === ""}
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((t, index) => (
          <li
            key={index}
            className="flex items-center justify-between bg-gray-50 p-2 rounded shadow"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => handleToggleComplete(index)}
              />
              <span
                className={`${
                  t.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {t.text}
              </span>
            </div>
            <button
              onClick={() => handleDelete(index)}
              className="text-red-500 hover:text-red-700 font-bold"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 text-center">
        <p>Total Tasks: <span className="font-semibold">{totalTasks}</span></p>
        <p>Completed Tasks: <span className="font-semibold">{completedTasks}</span></p>
      </div>
    </div>
  );
}

export default TodoApp;
