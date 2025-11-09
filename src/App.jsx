import React, { useEffect, useState } from "react";
import api from "./api";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState(null);

  const fetchNotes = async () => {
    const res = await api.get("/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (note) => {
    await api.post("/notes", note);
    fetchNotes();
  };

  const updateNote = async (note) => {
    await api.put(`/notes/${note.id}`, note);
    setCurrentNote(null);
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await api.delete(`/notes/${id}`);
    fetchNotes();
  };

  const editNote = (note) => {
    setCurrentNote(note);
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <NoteForm
          addNote={addNote}
          updateNote={updateNote}
          currentNote={currentNote}
        />
        <NoteList
          notes={notes}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      </div>
    </div>
  );
}
