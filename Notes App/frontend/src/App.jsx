import { useState } from "react";
import SearchBar from "./components/SearchBar";
import NoteList from "./components/NoteList";
import NoteEditor from "./components/NoteEditor";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNote, setActiveNote] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  const handleSaveSuccess = () => {
    setRefreshTrigger((prev) => !prev);
    setActiveNote(null);
    setShowEditor(false);
  };

  return (
    <div className="bg-[#1e1f20] min-h-screen text-gray-100 font-sans">
      <div className="max-w-7xl mx-auto p-3 sm:p-4 h-screen flex flex-col">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 border-b border-[#3a3b3c]">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-500 text-center sm:text-left">
            Notes App
          </h1>

          <div className="w-full sm:w-auto flex justify-center sm:justify-end">
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>
        </header>

        {/* Main Layout */}
        <div className="flex-1 py-4 overflow-hidden">
          {/* MOBILE VIEW */}
          <div className="lg:hidden h-full">
            {!showEditor ? (
              <div className="h-full flex flex-col gap-4">
                <button
                  onClick={() => {
                    setActiveNote(null);
                    setShowEditor(true);
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg"
                >
                  Create Note
                </button>

                <div className="flex-1 bg-[#2e2f30] rounded-xl overflow-hidden border border-[#3a3b3c]">
                  <NoteList
                    activeNote={activeNote}
                    setActiveNote={setActiveNote}
                    searchQuery={searchQuery}
                    refreshTrigger={refreshTrigger}
                    setShowEditor={setShowEditor}
                  />
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col gap-4">
                <div className="flex-1 flex flex-col">
                  <NoteEditor
                    activeNote={activeNote}
                    onSave={handleSaveSuccess}
                    onCancel={() => setActiveNote(null)}
                    setShowEditor={setShowEditor}
                  />
                </div>
              </div>
            )}
          </div>

          {/* DESKTOP VIEW */}
          <div className="hidden lg:flex gap-6 h-full">
            {/* Notes List */}
            <div className="w-1/3 bg-[#2e2f30] rounded-xl overflow-hidden border border-[#3a3b3c]">
              <NoteList
                activeNote={activeNote}
                setActiveNote={setActiveNote}
                searchQuery={searchQuery}
                refreshTrigger={refreshTrigger}
                setShowEditor={setShowEditor}
              />
            </div>

            {/* Editor */}
            <div className="w-2/3 bg-[#2e2f30] rounded-xl border border-[#3a3b3c] p-6">
              <NoteEditor
                activeNote={activeNote}
                onSave={handleSaveSuccess}
                onCancel={() => setActiveNote(null)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
