import React from "react";

const NoteView = ({ note, onClose }) => {
  if (!note) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-96 shadow-lg">
        <h2 className="text-2xl font-bold mb-2">{note.title}</h2>
        <p className="text-gray-700 mb-4">{note.content}</p>
        <button
          onClick={onClose}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default NoteView;
