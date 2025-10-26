import React, { useState, useEffect } from "react";

const defaultHabits = [
  { id: 1, text: "Drink water", streak: 2, done: false },
  { id: 2, text: "Walk 5k steps", streak: 5, done: false }
];

export default function HabitWidget() {
  const [habits, setHabits] = useState(
    JSON.parse(localStorage.getItem("habits")) || defaultHabits
  );

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const toggle = id =>
    setHabits(
      habits.map(h =>
        h.id === id
          ? { ...h, done: !h.done, streak: h.done ? h.streak : h.streak + 1 }
          : h
      )
    );

  return (
    <div>
      <h3>Habit Tracker</h3>
      {habits.map(habit => (
        <div key={habit.id} style={{ marginBottom: 8 }}>
          <input
            type="checkbox"
            checked={habit.done}
            onChange={() => toggle(habit.id)}
          />
          {habit.text} <span>🔥 {habit.streak}</span>
        </div>
      ))}
    </div>
  );
}
