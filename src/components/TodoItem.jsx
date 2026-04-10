export default function TodoItem({
  todo,
  toggleTodo,
  deleteTodo,
  tab
}) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      <span style={{
        textDecoration: todo.completed
          ? "line-through"
          : "none"
      }}>
        {todo.text}
      </span>

      {tab === "completed" && (
        <button onClick={() => deleteTodo(todo.id)}>
          ❌
        </button>
      )}
    </div>
  );
}