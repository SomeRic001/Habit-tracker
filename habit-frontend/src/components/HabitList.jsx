import HabitCard from "./HabitCard";

export default function HabitList({ habits, refreshHabits }) {
  if (!habits.length) {
    return <p>No habits yet.</p>;
  }

  return (
    <div>
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          refreshHabits={refreshHabits}
        />
      ))}
    </div>
  );
}
