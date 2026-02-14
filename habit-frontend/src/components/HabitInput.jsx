import { useState } from "react";
import API from "../api";

export default function HabitInput({ refreshHabits }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    await API.post("habits/", { name, description });

    setName("");
    setDescription("");
    refreshHabits();
  };

  return (
    <div className="card">
      <h3>Add Habit</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Habit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button className="btn-gray">Add</button>
      </form>
    </div>
  );
}
