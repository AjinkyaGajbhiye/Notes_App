import { useState, useEffect } from "react";
import "./Notes.css";

export default function Notes() {
  const LIMIT = 100;

  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  // Load notes from localStorage (runs only on first load)
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function handleSave() {
    if (text.trim() === "") return;

    if (editingIndex !== null) {
      const updated = [...notes];
      updated[editingIndex] = text;
      setNotes(updated);
      setEditingIndex(null);
    } else {
      setNotes([...notes, text]);
    }
    setText("");
  }

  function handleDelete(index) {
    setNotes(notes.filter((_, i) => i !== index));
  }

  function handleEdit(index) {
    setText(notes[index]);
    setEditingIndex(index);
  }

  return (
    <div className="notes-wrapper">
      <div className="notes-list">
        {notes.map((note, i) => (
          <div key={i} className="note-card">
            <p>{note}</p>
            <div className="btn-group">
              <button onClick={() => handleDelete(i)} className="del-btn">
                Delete
              </button>
              <button onClick={() => handleEdit(i)} className="edit-btn">
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="new-note-card">
        <textarea
          placeholder="Type..."
          maxLength={LIMIT}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p>{LIMIT - text.length} Left</p>
        <button onClick={handleSave} className="save-btn">
          Save
        </button>
      </div>
    </div>
  );
}
