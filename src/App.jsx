import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [tab, setTab] = useState("all");
  const [text, setText] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
    setText("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const deleteAllCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const filteredTodos = todos.filter((t) => {
    if (tab === "active") return !t.completed;
    if (tab === "completed") return t.completed;
    return true;
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-100">
        <h1 className="text-2xl font-bold text-center mb-6">#todo</h1>

        {/* Tabs */}
        <div className="flex justify-between mb-4 border-b">
          {["all", "active", "completed"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-2 capitalize w-full ${
                tab === t
                  ? "border-b-2 border-blue-500 text-blue-500"
                  : "text-gray-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Input */}
        {(tab === "all" || tab === "active") && (
          <div className="flex gap-2 mb-4">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="add details"
              className="flex-1 border rounded-lg px-3 py-2 outline-none"
            />
            <button
              onClick={addTodo}
              className="bg-blue-500 text-white px-4 rounded-lg"
            >
              Add
            </button>
          </div>
        )}

        {/* List */}
        <div className="space-y-3">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span
                  className={`${
                    todo.completed
                      ? "line-through text-gray-400"
                      : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>

              {tab === "completed" && (
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-red-500"
                >
                  🗑️
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Delete all */}
        {tab === "completed" && filteredTodos.length > 0 && (
          <button
            onClick={deleteAllCompleted}
            className="mt-6 w-full bg-red-500 text-white py-2 rounded-lg"
          >
            Delete all
          </button>
        )}
      </div>
    </div>
  );
}
