import { useState } from "react";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";

function Home() {
  const [notes, setNotes] = useState([]);

  const addNote = (text) => {
    const newNote = {
      id: Date.now(),
      text,
      createdAt: new Date().toLocaleString(),
    };

    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="app-shell">
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">Elegant Notes</h1>
          <p className="app-subtitle">Capture your ideas beautifully, one note at a time.</p>
        </header>

        <div className="notes-toolbar">
          <span className="notes-count">{notes.length} note{notes.length === 1 ? "" : "s"}</span>
        </div>

        <NoteForm addNote={addNote} />

        <NoteList notes={notes} deleteNote={deleteNote} />
      </div>
    </div>
  );
}

export default Home;