import React, { useState, useEffect } from "react";
import { FaCheck, FaTrash, FaPlus } from "react-icons/fa";

const mockTodos = [
  { id: 1, text: "Finish React project", done: false },
  { id: 2, text: "Read a tech blog", done: false },
  { id: 3, text: "Take a break", done: false }
];

export default function TodoWidget() {
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || mockTodos
  );
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, done: false }]);
      setInput("");
    }
  };

  const toggle = (id) =>
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );

  const remove = (id) => setTodos(todos.filter((todo) => todo.id !== id));

  return (
    <div>
      <h3>To-Do List</h3>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
        <input
          style={{ flexGrow: 1, marginRight: 8, padding: "6px 8px" }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add new..."
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button onClick={addTodo} title="Add task">
          <FaPlus />
        </button>
      </div>
      {todos.length === 0 && <div>No tasks 🔥</div>}
      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: 6,
            cursor: "pointer"
          }}
        >
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => toggle(todo.id)}
            style={{ marginRight: 8 }}
          />
          <span
            style={{
              flexGrow: 1,
              textDecoration: todo.done ? "line-through" : "none"
            }}
            onDoubleClick={() => remove(todo.id)}
            title="Double click to remove"
          >
            {todo.text}
          </span>
          {todo.done && <FaCheck style={{ color: "green", marginLeft: 5 }} />}
          <button
            onClick={() => remove(todo.id)}
            style={{ background: "transparent", border: "none", color: "red" }}
            title="Remove task"
          >
            <FaTrash />
          </button>
        </div>
      ))}
      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress"
          style={{
            width:
              todos.length > 0
                ? `${(todos.filter((t) => t.done).length / todos.length) * 100}%`
                : 0
          }}
        />
      </div>
    </div>
  );
}

