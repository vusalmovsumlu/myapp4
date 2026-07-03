import React, { useRef, useState } from "react";
import Todo from "./Todo";
import "./Todo.css";

export default function TodoMenu() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Write Code", isCompleted: true },
    { id: 2, text: "READ BOOK", isCompleted: false },
  ]);
  const [inputText, setInputText] = useState("");
  const nextId = useRef(3);

  const addTodo = () => {
    if (!inputText.trim()) return;

    const newTodo = {
      id: nextId.current,
      text: inputText,
      isCompleted: false,
    };

    setTodos([...todos, newTodo]);
    setInputText("");
    nextId.current += 1;
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id) => {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
    );
    setTodos(updated);
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <input
          className="todo-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button className="add-btn" onClick={addTodo}>
          ADD
        </button>
      </div>

      <ul className="todo-list">
        {todos.map((t) => (
          <Todo
            key={t.id}
            todo={t}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
          />
        ))}
      </ul>
    </div>
  );
}