import { useState } from "react";
import CircularProgress from "./CircularProgress";
import ProgressBar from "./ProgressBar";

function Todo() {
  const [input, setInput] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodoItem = () => {
    if (input.trim() === "") return;

    const item = {
      id: Date.now(),
      text: input.trim(),
      completed: false,
    };

    setTodoList((prev) => [...prev, item]);
    setInput("");
  };

  const todoCompleted = (id) => {
    setTodoList(
      todoList.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodoList(todoList.filter((t) => t.id !== id));
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    setTodoList(
      todoList.map((t) => (t.id === id ? { ...t, text: editText } : t)),
    );
    setEditId(null);
    setEditText("");
  };
  const completedCount = todoList.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors">
      <div className="w-full max-w-md  bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 m-2">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-800 dark:text-white">
          📝 Todo App
        </h1>
        <div className="flex sm:flex-row items-center gap-6 mb-4">
          <div className="flex-1 w-full">
            <ProgressBar completed={completedCount} total={todoList.length} />
          </div>
          <div>
            <CircularProgress
              completed={completedCount}
              total={todoList.length}
            />
          </div>
        </div>
        {/* Input Section */}
        <div className="flex gap-2 mb-4 border-t-1  pt-3">
          <input
            type="text"
            placeholder="Enter todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTodoItem}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition"
          >
            Add
          </button>
        </div>
        {/* Todo List */}
        <ul className="space-y-3 max-h-64 overflow-y-auto">
          {todoList.map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 px-4 py-3 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => todoCompleted(t.id)}
                  className="w-4 h-4 accent-blue-600 cursor-pointer"
                />

                {editId === t.id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 px-2 py-1 rounded border dark:border-gray-600 bg-white dark:bg-gray-600 text-gray-800 dark:text-white"
                  />
                ) : (
                  <span
                    className={`text-gray-800 dark:text-gray-100 ${
                      t.completed ? "line-through opacity-60" : ""
                    }`}
                  >
                    {t.text}
                  </span>
                )}
              </div>
              <div className="flex gap-2 ml-2">
                {editId === t.id ? (
                  <button
                    onClick={() => saveEdit(t.id)}
                    className="px-4 py-2 rounded-lg bg-green-500 text-white font-semibold shadow-md hover:bg-green-700 hover:shadow-lg transition"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(t)}
                    className="px-4 py-2 rounded-lg bg-gray-800 text-yellow-700 text-xs font-semibold shadow-md hover:bg-slate-700 hover:text-amber-400 hover:shadow-lg transition"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => deleteTodo(t.id)}
                  className="px-4 py-2 rounded-lg bg-slate-800 text-red-400 font-semibold text-xs shadow-md hover:bg-slate-700 hover:text-red-300 hover:shadow-lg transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
        {/* Hint */}
        <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4">
          Don't make excuse ⚠️
        </p>
      </div>
    </div>
  );
}

export default Todo;
