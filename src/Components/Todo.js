import React from "react";

export default function Todo({ todo, deleteTodo, toggleTodo }) {
  return (
    <li className="todo-item">
      <div className="todo-left">
        <button className="check-btn" onClick={() => toggleTodo(todo.id)}>
          {todo.isCompleted ? "✅" : "⭕"}
        </button>
        <span className={`todo-text ${todo.isCompleted ? "completed" : ""}`}>
          {todo.text}
        </span>
      </div>

      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        ❌
      </button>
    </li>
  );
}