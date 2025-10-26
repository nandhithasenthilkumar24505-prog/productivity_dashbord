import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function CalendarWidget() {
  const [date, setDate] = useState(new Date());

  return (
    <div>
      <h3>Calendar</h3>
      <Calendar value={date} onChange={setDate} />
      <div>Selected: {date.toDateString()}</div>
    </div>
  );
}
