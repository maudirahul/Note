import React, { useState, useEffect } from "react";
import { getNotes, deleteNotes } from "../services/api";

const NoteList = ({
  activeNote,
  setActiveNote,
  searchQuery,
  refreshTrigger,
  setShowEditor
}) => {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotes = async () => {
    setIsLoading(true);

    try {
      const data = await getNotes(searchQuery);
      setNotes(data);
    } catch (error) {
      console.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [searchQuery, refreshTrigger]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?",
    );

    if (!confirmDelete) return;

    try {
      await deleteNotes(id);

      fetchNotes();

      if (activeNote?._id === id) {
        setActiveNote(null);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  if (isLoading) {
    return <p className="text-center text-gray-400 p-4">Loading notes...</p>;
  }

  if (notes.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-center text-gray-400 p-4">
        No notes found, Create your first note
      </div>
    );
  }

  return (
    <div className="bg-[#2e2f30] h-full overflow-y-auto p-3 sm:p-4 space-y-3">
      {notes.map((note) => {
        const isActive = activeNote?._id === note._id;

        return (
          <div
            key={note._id}
            onClick={() => setActiveNote(note)}
            className={`p-3 sm:p-4 rounded cursor-pointer border-l-4 transition ${
              isActive
                ? "bg-[#4b4c4f] border-blue-500"
                : "bg-[#3a3b3c] border-transparent hover:bg-[#424345]"
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="text-gray-100 font-semibold text-sm sm:text-base wrap-break-words">
                {note.title}
              </h3>

              <button
                onClick={(e) => handleDelete(note._id, e)}
                className="text-red-400 hover:text-red-800 text-sm shrink-0"
              >
                Delete
              </button>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 mb-2 wrap-break-words line-clamp-2">
              {note.content || "No content..."}
            </p>

            <p className="text-[11px] sm:text-xs text-gray-500">
              {new Date(note.updatedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default NoteList;
