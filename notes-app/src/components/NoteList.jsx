import NoteItem from "./NoteItem";

function NoteList({ notes, deleteNote }) {
  return (
    <div className="note-list">
      {notes.length === 0 ? (
        <div className="empty-state">
          <h3>No notes yet</h3>
          <p>Your fresh ideas will appear here.</p>
        </div>
      ) : (
        notes.map((note) => (
          <NoteItem key={note.id} note={note} deleteNote={deleteNote} />
        ))
      )}
    </div>
  );
}

export default NoteList;