import { useEffect, useState } from "react";
import API from "./api";
import HabitInput from "./components/HabitInput";
import HabitList from "./components/HabitList";
import "./index.css";

function App() {
  const [habits, setHabits] = useState([]);
  const [progress, setProgress] = useState(0);

  const fetchHabits = async () => {
    const res = await API.get("habits/");
    setHabits(res.data);

    // Calculate progress
    if (res.data.length === 0) {
      setProgress(0);
    } else {
      const completed = res.data.filter(h => h.completed_today).length;
      setProgress(Math.round((completed / res.data.length) * 100));
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  return (
    <div className="app-container">
      <h1>Habit Tracker</h1>

      {/* Progress Bar */}
      <div className="card">
        <h3>Today's Progress</h3>
        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p>{progress}% completed</p>
      </div>

      <HabitInput refreshHabits={fetchHabits} />
      <HabitList habits={habits} refreshHabits={fetchHabits} />
    </div>
  );
}

export default App;
