import React, { useState, useRef, useEffect } from "react";



const NotesView = ({ group, notes, addNote }) => {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [text]);

  
  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const options = {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    };
    return date.toLocaleString("en-IN", options);
  };

  // Add new note
  const handleSubmit = () => {
    if (!text.trim()) return;
    const newNote = {
      text,
      time: new Date().toISOString(),
    };
    addNote(newNote.text, newNote.time);
    setText("");
  };

  // Send on Enter 
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="notes-view">
      {/* Header */}
      <div
        className="notes-header sticky"
        style={{ backgroundColor: group.color }}
      >
        <div
          className="group-icon"
          style={{
            backgroundColor: "#fff",
            color: group.color,
          }}
        >
          {group.initials}
        </div>
        <h3>{group.name}</h3>
      </div>

      {/* Notes list */}
      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="no-notes">No notes yet.</p>
        ) : (
          notes.map((n, i) => (
            <div className="note-card" key={i}>
              <p className="note-text">{n.text}</p>
              <span className="note-time">{formatDateTime(n.time)}</span>
            </div>
          ))
        )}
      </div>

      {/* */}
      <div
        className="note-input"
        style={{
          backgroundColor: group.color,
        }}
      >
        <div className="input-box">
          <textarea
            ref={textareaRef}
            placeholder="Enter your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
          <button
            disabled={!text.trim()}
            onClick={handleSubmit}
            className={`send-btn ${text.trim() ? "active" : ""}`}
          >
            <img src="/send-icon.png" alt="Send Icon" />

          </button>
        </div>
      </div>
    </div>
  );
};

export default NotesView;
