import React, { useState, useEffect } from "react";
import { createNotes, updateNotes } from "../services/api";

const NoteEditor = ({ activeNote, onSave, onCancel, setShowEditor }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (activeNote) {
      setTitle(activeNote.title);
      setContent(activeNote.content || "");
    } else {
      setTitle("");
      setContent("");
    }

    setError("");
  }, [activeNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return setError("Title is required");
    }

    setIsSubmitting(true);

    try {
      const noteData = { title, content };

      if (activeNote) {
        await updateNotes(activeNote._id, noteData);
      } else {
        await createNotes(noteData);
      }

      setTitle("");
      setContent("");
      onSave();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full gap-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#3a3b3c] pb-3">
        <h2 className="text-xl font-semibold text-gray-200">
          {activeNote ? "Edit Note" : "Create Note"}
        </h2>

        {activeNote && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-[#3a3b3c] text-gray-300 px-3 py-1 rounded"
          >
            New Note
          </button>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-900/40 border border-red-500/50 text-red-200 p-3 rounded">
          {error}
        </div>
      )}

      {/* Title */}
      <input
        type="text"
        placeholder="Enter title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-[#3a3b3c] border border-[#4b4c4f] text-gray-100 p-3 rounded focus:outline-none focus:border-blue-500"
      />

      {/* Content */}
      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1 bg-[#3a3b3c] border border-[#4b4c4f] text-gray-100 p-4 rounded resize-none focus:outline-none focus:border-blue-500"
      />

      {/* Button */}
      <div className="flex items-center pt-4">
        {/* Mobile Only Back Button */}
        <button
          type="button"
          onClick={() => setShowEditor(false)}
          className="lg:hidden bg-[#3a3b3c] hover:bg-[#4b4c4f] text-white px-4 py-2 rounded-lg"
        >
          Back
        </button>

        {/* Save Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="ml-auto bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : activeNote
              ? "Update Note"
              : "Save Note"}
        </button>
      </div>
    </form>
  );
};

export default NoteEditor;
