import React from "react";

export default function NoteList({ notes, deleteNote, editNote }) {
  return (
    <div>
      {notes.length === 0 ? (
        <p className="text-muted text-center">No notes found.</p>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="card mb-3 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">{note.title}</h5>
              <p className="card-text">{note.content}</p>
              <div className="d-flex justify-content-end gap-2">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => editNote(note)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => deleteNote(note.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
