import React from "react";

export default function AnalyticsWidget({ todos, habits, timerLog }) {
  const completed = todos.filter(t=>t.done).length;
  const streak = habits && habits.length > 0 ? Math.max(...habits.map(h=>h.value)) : 0;
  const focusMinutes = timerLog ? (timerLog.reduce((sum, t)=>sum + t, 0)/60).toFixed(1) : 0;

  return (
    <div>
      <h3>Analytics</h3>
      <ul>
        <li>Tasks Completed: <b>{completed}</b></li>
        <li>Best Habit Streak: <b>{streak}</b></li>
        <li>Total Focus Time: <b>{focusMinutes} min</b></li>
      </ul>
    </div>
  );
}
