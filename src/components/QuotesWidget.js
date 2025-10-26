import React, { useState, useEffect } from "react";

const QUOTES = [
  "Success is the sum of small efforts repeated day in and day out.",
  "Don’t limit your challenges. Challenge your limits.",
  "Opportunities don’t happen. You create them.",
  "Small steps every day.",
  "Stay positive, work hard, make it happen.",
  "Focus on progress, not perfection.",
  "Believe in yourself and all that you are.",
  "You are stronger than your excuses.",
  "Strive for greatness one step at a time.",
  "Discipline is the bridge between goals and accomplishment."
];

export default function QuotesWidget() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    // Simple: show a new quote each day
    const day = new Date().getDate();
    setQuote(QUOTES[day % QUOTES.length]);
  }, []);

  return (
    <div>
      <h3>Daily Quote</h3>
      <em style={{ fontWeight: "bold" }}>{quote}</em>
    </div>
  );
}

