import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import NotesView from "./components/NotesView";
import Modal from "./components/Modal";
import Welcome from "./components/Welcome";
import "./styles/App.css";

const LOCAL_KEYS = {
  GROUPS: "pocket-notes-groups",
  NOTES: "pocket-notes-data",
  ACTIVE: "pocket-notes-active",
};

function App() {
  // Load saved groups from localStorage
  const [groups, setGroups] = useState(() => {
    const raw = localStorage.getItem(LOCAL_KEYS.GROUPS);
    return raw ? JSON.parse(raw) : [];
  });

  // Load saved notes
  const [notes, setNotes] = useState(() => {
    const raw = localStorage.getItem(LOCAL_KEYS.NOTES);
    return raw ? JSON.parse(raw) : {};
  });

  // Load active group (optional)
  const [activeGroup, setActiveGroup] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Save to localStorage whenever groups or notes change
  useEffect(() => {
    localStorage.setItem(LOCAL_KEYS.GROUPS, JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEYS.NOTES, JSON.stringify(notes));
  }, [notes]);

  // ✅ Add Group
  const addGroup = (name, color) => {
    const trimmed = name.trim();
    if (!trimmed) {
      alert("Please enter a group name!");
      return false;
    }

    const initials = trimmed
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const exists = groups.some(
      (g) => g.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      alert("This group name already exists!");
      return false;
    }

    const newGroup = { name: trimmed, color, initials };
    setGroups([...groups, newGroup]);
    setNotes({ ...notes, [trimmed]: [] });
    setIsModalOpen(false);
    return true;
  };

  // ✅ Add Note
  const addNote = (text) => {
    if (!activeGroup) return;
    const newNote = {
      text,
      time: new Date().toLocaleString(),
    };
    const updatedNotes = {
      ...notes,
      [activeGroup.name]: [...(notes[activeGroup.name] || []), newNote],
    };
    setNotes(updatedNotes);
  };

  return (
    <div className="app">
      {/* Sidebar on left */}
      <Sidebar
        groups={groups}
        setActiveGroup={setActiveGroup}
        activeGroup={activeGroup}
        openModal={() => setIsModalOpen(true)}
      />

      {/* Right Side */}
      <main className="main-view">
        {activeGroup ? (
          <NotesView
            group={activeGroup}
            notes={notes[activeGroup.name] || []}
            addNote={addNote}
          />
        ) : (
          <Welcome />
        )}
      </main>

      {/* Modal */}
      {isModalOpen && (
        <Modal close={() => setIsModalOpen(false)} addGroup={addGroup} />
      )}
    </div>
  );
}

export default App;
