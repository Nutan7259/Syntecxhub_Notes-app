import React, { useState, useRef, useEffect } from "react";

function Notes() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const inputRef = useRef(null);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addOrUpdateNote = () => {
    if (note.trim() === "") return;

    if (editIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[editIndex] = note;
      setNotes(updatedNotes);
      setEditIndex(null);
    } else {
      setNotes([...notes, note]);
    }

    setNote("");
    inputRef.current.focus();
  };

  const editNote = (index) => {
    setNote(notes[index]);
    setEditIndex(index);
    inputRef.current.focus();
  };

  const deleteNote = (index) => {
    const filteredNotes = notes.filter((_, i) => i !== index);
    setNotes(filteredNotes);
  };

  return (
    <div className="notes-box">
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={addOrUpdateNote}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <ul>
        {notes.map((n, index) => (
          <li key={index}>
            {n}
            <div>
              <button onClick={() => editNote(index)}>✏️</button>
              <button onClick={() => deleteNote(index)}>❌</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notes;
