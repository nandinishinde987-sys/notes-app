function NoteItem({ note, deleteNote }) {
  return (
    <div className="note-card">
      <div className="note-content">
        <p className="note-text">{note.text}</p>
        <span className="note-meta">{note.createdAt}</span>
      </div>

      <button className="note-delete" onClick={() => deleteNote(note.id)}>
        Delete
      </button>
    </div>
  );
}

export default NoteItem;