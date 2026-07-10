
import { useEffect, useMemo, useState } from 'react';
import './App.css';

const STORAGE_KEY = 'luxury-notes-app';

function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function formatTime(date) {
  return new Intl.DateTimeFormat('en', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

function App() {
  const [notes, setNotes] = useState(() => {
    if (typeof window === 'undefined') return [];

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState('');
  const [now, setNow] = useState(new Date());
  const [error, setError] = useState('');

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...notes]
      .filter((note) => note.text.toLowerCase().includes(query))
      .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));
  }, [notes, search]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanText = draft.trim();

    if (!cleanText) {
      setError('Write something before saving your note.');
      return;
    }

    const newNote = {
      id: Date.now(),
      text: cleanText,
      createdAt: new Date().toISOString(),
      isPinned: false,
    };

    setNotes((current) => [newNote, ...current]);
    setDraft('');
    setError('');
  };

  const togglePin = (id) => {
    setNotes((current) =>
      current.map((note) => (note.id === id ? { ...note, isPinned: !note.isPinned } : note)),
    );
  };

  const deleteNote = (id) => {
    setNotes((current) => current.filter((note) => note.id !== id));
  };

  const clearAll = () => {
    setNotes([]);
    setSearch('');
  };

  return (
    <div className="app-shell">
      <div className="app-card">
        <header className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Elegant Notes Studio</p>
            <h1>Keep your ideas polished and close at hand.</h1>
            <p className="hero-text">
              Capture thoughts, plans, and reminders in a calm workspace that feels as refined as your ideas.
            </p>
          </div>

          <div className="date-card">
            <p className="date-label">Current time</p>
            <h2>{formatDate(now)}</h2>
            <p>{formatTime(now)}</p>
          </div>
        </header>

        <section className="control-panel">
          <form className="compose-form" onSubmit={handleSubmit}>
            <textarea
              className="note-textarea"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                if (error) setError('');
              }}
              placeholder="Write a fresh note..."
              maxLength={280}
              rows={4}
            />

            <div className="form-actions">
              <div className="helper-row">
                <span>{draft.trim().length}/280</span>
                <span>{notes.length} saved notes</span>
              </div>
              <button type="submit" className="primary-btn">
                Add Note
              </button>
            </div>
            {error ? <p className="error-text">{error}</p> : null}
          </form>

          <div className="toolbar">
            <label className="search-box" htmlFor="search-notes">
              <span>🔎</span>
              <input
                id="search-notes"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search notes"
              />
            </label>
            <button type="button" className="ghost-btn" onClick={clearAll}>
              Clear All
            </button>
          </div>
        </section>

        <section className="notes-section">
          {filteredNotes.length ? (
            <div className="notes-grid">
              {filteredNotes.map((note) => (
                <article className={`note-card${note.isPinned ? ' pinned' : ''}`} key={note.id}>
                  <div className="note-body">
                    <div className="note-top-row">
                      <span className="note-badge">{note.isPinned ? 'Pinned' : 'Note'}</span>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => togglePin(note.id)}
                        aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
                      >
                        {note.isPinned ? '📌' : '📍'}
                      </button>
                    </div>

                    <p className="note-text">{note.text}</p>

                    <div className="note-footer">
                      <span>
                        {new Date(note.createdAt).toLocaleString([], {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </span>
                      <button type="button" className="delete-btn" onClick={() => deleteNote(note.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No notes yet</h3>
              <p>Start with a fresh idea and let this space hold it beautifully.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
