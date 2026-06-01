import React, { useState } from "react";
import "./Input.css";

export const Input = ({ onsubmit }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onsubmit(input.trim());
    setInput("");
  };

  return (
    <div className="container">
      <input
        type="text"
        className="input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
      />
      <button onClick={handleSubmit} className="button">
        Add Task
      </button>
    </div>
  );
};

export default Input;
