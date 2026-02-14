import API from "../api";

export default function HabitCard({ habit, refreshHabits }) {
  const toggleHabit = async () => {
    await API.post(`habits/${habit.id}/toggle/`);
    refreshHabits();
  };

  const deleteHabit = async () => {
    await API.delete(`habits/${habit.id}/delete/`);
    refreshHabits();
  };

  return (
    <div className="card">
      <div style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
        <h3 style={{ margin: 0 }}>{habit.name}</h3>
        <span className="streak">{habit.streak} 🔥</span>
      </div>
      <p>{habit.description}</p>

      <button
        className={habit.completed_today ? "btn-green" : "btn-gray"}
        onClick={toggleHabit}
      >
        {habit.completed_today ? "Completed Today" : "Mark Done"}
      </button>

      <button
        className="btn-red"
        onClick={deleteHabit}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </div>
  );
}
