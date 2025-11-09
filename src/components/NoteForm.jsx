import React, { useState, useEffect } from "react";

export default function NoteForm({ addNote, updateNote, currentNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title);
      setContent(currentNote.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [currentNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentNote) {
      updateNote({ ...currentNote, title, content });
    } else {
      addNote({ title, content });
    }
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-2">
        <input
          type="text"
          className="form-control"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="mb-2">
        <textarea
          className="form-control"
          placeholder="Note Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="3"
          required
        />
      </div>
      <button type="submit" className="btn btn-primary w-100">
        {currentNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}
