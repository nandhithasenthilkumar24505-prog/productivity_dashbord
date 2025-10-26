import React, { useState, useRef } from "react";

export default function TimerWidget() {
  const [seconds, setSeconds] = useState(1500); // Pomodoro: 25 min
  const [running, setRunning] = useState(false);
  const interval = useRef();

  React.useEffect(() => {
    if (running) {
      interval.current = setInterval(() => {
        setSeconds((prev) => {
          if (prev > 0) return prev - 1;
          clearInterval(interval.current);
          alert("Pomodoro session done!");
          setRunning(false);
          return 0;
        });
      }, 1000);
    }
    return () => clearInterval(interval.current);
  }, [running]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const ss = String(s % 60).padStart(2, "0");
    return `${m}:${ss}`;
  };

  const reset = () => {
    setSeconds(1500);
    setRunning(false);
  };

  return (
    <div>
      <h3>Focus Timer</h3>
      <div style={{ fontSize: 32, margin: 6 }}>{formatTime(seconds)}</div>
      <button onClick={() => setRunning((v) => !v)}>{running ? "Pause" : "Start"}</button>
      <button onClick={reset} style={{ marginLeft: 4 }}>Reset</button>
    </div>
  );
}
