import { useState } from "react";

function NoteForm({ addNote }) {
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (note.trim() === "") {
      setError("Please enter a note before saving.");
      return;
    }

    addNote(note);
    setNote("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        type="text"
        className="note-input"
        placeholder="Write a beautiful note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button type="submit" className="note-submit">
        Add Note
      </button>

      {error && <p className="form-error">{error}</p>}
    </form>
  );
}

export default NoteForm;