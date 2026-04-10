import { useState } from "react";

export default function TodoInput({ addTodo }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    addTodo(text);
    setText("");
  };

  return (
    <div className="input">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="add details"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}