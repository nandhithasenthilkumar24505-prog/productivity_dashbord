// src/components/NotesWidget.js
import React, { useState, useEffect } from "react";

const mockNotes = [
  { id: 1, text: "Start dashboard coding" },
  { id: 2, text: "Interview at 5pm" }
];

export default function NotesWidget() {
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || mockNotes
  );
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (input.trim()) {
      setNotes([...notes, { id: Date.now(), text: input }]);
      setInput("");
    }
  };

  const remove = (id) => setNotes(notes.filter(n => n.id !== id));

  return (
    <div>
      <h3>Notes</h3>
      <div>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add note..."
          onKeyDown={e => e.key === "Enter" && addNote()}
        />
        <button onClick={addNote}>Add</button>
      </div>
      <ul>
        {notes.map(note => (
          <li
            key={note.id}
            style={{ cursor: "pointer" }}
            title="Double click to remove"
            onDoubleClick={() => remove(note.id)}
          >
            {note.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
