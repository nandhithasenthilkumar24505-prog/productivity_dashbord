import React, { useState, useEffect } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import TodoWidget from "./components/TodoWidget";
import NotesWidget from "./components/NotesWidget";
import CalendarWidget from "./components/CalendarWidget";
import HabitWidget from "./components/HabitWidget";
import TimerWidget from "./components/TimerWidget";
import UserProfile from "./components/UserProfile";
import AnalyticsWidget from "./components/AnalyticsWidget";
import ThemePicker from "./components/ThemePicker";
import QuotesWidget from "./components/QuotesWidget";
import WidgetContainer from "./components/WidgetContainer";
import "./App.css";

// For the widget market
const ALL_WIDGETS = [
  { key: "TodoWidget", name: "To-Do List" },
  { key: "NotesWidget", name: "Notes" },
  { key: "CalendarWidget", name: "Calendar" },
  { key: "HabitWidget", name: "Habit Tracker" },
  { key: "TimerWidget", name: "Focus Timer" },
  { key: "AnalyticsWidget", name: "Analytics" },
  { key: "QuotesWidget", name: "Motivational Quote" }
];

// Main App function
function App() {
  // State for todos, habits, and timer log for analytics
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );
  const [habits, setHabits] = useState(
    JSON.parse(localStorage.getItem("habits")) || []
  );
  const [timerLog, setTimerLog] = useState(
    JSON.parse(localStorage.getItem("timerLog")) || []
  );

  // USER PROFILE
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user")) || { name: "User" }
  );

  // SELECTED WIDGETS
  const [widgets, setWidgets] = useState(() => {
    const raw = localStorage.getItem("widgets");
    try {
      return raw
        ? JSON.parse(raw)
        : [
            { id: 1, name: "TodoWidget" },
            { id: 2, name: "NotesWidget" },
            { id: 3, name: "CalendarWidget" },
            { id: 4, name: "HabitWidget" },
            { id: 5, name: "TimerWidget" },
            { id: 6, name: "AnalyticsWidget" },
            { id: 7, name: "QuotesWidget" }
          ];
    } catch {
      return [
        { id: 1, name: "TodoWidget" },
        { id: 2, name: "NotesWidget" }
      ];
    }
  });

  // THEME
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // REMINDER AND SYNC TO STORAGE
  const [reminder, setReminder] = useState("");
  useEffect(() => { localStorage.setItem("widgets", JSON.stringify(widgets)); }, [widgets]);
  useEffect(() => { document.body.className = theme; localStorage.setItem("theme", theme); }, [theme]);
  useEffect(() => { localStorage.setItem("user", JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem("todos", JSON.stringify(todos)); }, [todos]);
  useEffect(() => { localStorage.setItem("habits", JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem("timerLog", JSON.stringify(timerLog)); }, [timerLog]);
  useEffect(() => {
    if (reminder) { const t = setTimeout(() => setReminder(""), 4800); return () => clearTimeout(t);}
  }, [reminder]);
  useEffect(() => {
    const handler = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === "n") {
        const el = document.querySelector('input[placeholder="Add note..."]');
        if (el) el.focus();
        e.preventDefault();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "1") {
        const el = document.querySelector('input[placeholder="Add new..."]');
        if (el) el.focus();
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Widget Market component
  const WidgetMarket = () => (
    <div style={{ margin: "14px 0", padding: "10px 14px", border: "1px solid #d8e0f4", borderRadius: 10 }}>
      <b>Add/Remove Widgets:</b>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
        {ALL_WIDGETS.map(w => (
          <label key={w.key} style={{ marginRight: 12, minWidth: 150 }}>
            <input
              type="checkbox"
              checked={widgets.some(v => v.name === w.key)}
              onChange={e => {
                if (e.target.checked) {
                  setWidgets(ws => [...ws, { id: Date.now(), name: w.key }]);
                  setReminder(`${w.name} added!`);
                } else {
                  setWidgets(ws => ws.filter(ww => ww.name !== w.key));
                  setReminder(`${w.name} removed!`);
                }
              }}
            />
            {" "}{w.name}
          </label>
        ))}
      </div>
    </div>
  );

  // Prepare widgets for each route
  const dashboardWidgets = widgets.filter(
    w => ["TodoWidget", "NotesWidget", "HabitWidget", "TimerWidget", "CalendarWidget"].includes(w.name)
  );
  const analyticsWidgets = widgets.filter(w => w.name === "AnalyticsWidget");
  const quoteWidgets = widgets.filter(w => w.name === "QuotesWidget");

  // Widget mapping with prop passing where needed
  const WIDGET_COMPONENTS = {
    TodoWidget: <TodoWidget todos={todos} setTodos={setTodos} />,
    NotesWidget: <NotesWidget />,
    CalendarWidget: <CalendarWidget />,
    HabitWidget: <HabitWidget habits={habits} setHabits={setHabits} />,
    TimerWidget: <TimerWidget timerLog={timerLog} setTimerLog={setTimerLog} />,
    AnalyticsWidget: <AnalyticsWidget todos={todos} habits={habits} timerLog={timerLog} />,
    QuotesWidget: <QuotesWidget />
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <Router>
        <div className={`dashboard ${theme}`}>
          {reminder && (
            <div className="reminder-banner">{reminder}</div>
          )}
          <header>
            <UserProfile user={user} setUser={setUser} />
            <ThemePicker theme={theme} setTheme={setTheme} />
          </header>
          <nav className="main-nav">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/analytics">Analytics</NavLink>
            <NavLink to="/quotes">Quotes</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>
          <Routes>
            <Route path="/" element={
              <>
                <WidgetMarket />
                <div className="widget-grid">
                  {dashboardWidgets.map((w, idx) => (
                    <WidgetContainer
                      key={w.id}
                      index={idx}
                      widgets={widgets}
                      setWidgets={setWidgets}
                    >
                      {WIDGET_COMPONENTS[w.name]}
                    </WidgetContainer>
                  ))}
                </div>
              </>
            }/>
            <Route path="/analytics" element={
              <div className="widget-grid">
                {analyticsWidgets.length === 0
                  ? <div style={{fontSize:'1.2em',margin:'2em'}}>No analytics widgets added from settings</div>
                  : analyticsWidgets.map((w, idx) => (
                    <WidgetContainer
                      key={w.id}
                      index={idx}
                      widgets={widgets}
                      setWidgets={setWidgets}
                    >
                      {WIDGET_COMPONENTS[w.name]}
                    </WidgetContainer>
                  ))}
              </div>
            }/>
            <Route path="/quotes" element={
              <div className="widget-grid">
                {quoteWidgets.map((w, idx) => (
                  <WidgetContainer
                    key={w.id}
                    index={idx}
                    widgets={widgets}
                    setWidgets={setWidgets}
                  >
                    {WIDGET_COMPONENTS[w.name]}
                  </WidgetContainer>
                ))}
              </div>
            }/>
            <Route path="/settings" element={
              <WidgetMarket />
            }/>
          </Routes>
        </div>
      </Router>
    </DndProvider>
  );
}

export default App;
