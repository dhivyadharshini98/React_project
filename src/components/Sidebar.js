import React from "react";


const Sidebar = ({ groups, setActiveGroup, activeGroup, openModal }) => {
  return (
    <aside className="sidebar">
      <h2 className="sticky">Pocket Notes</h2>

      <div className="group-list">
        {groups.map((g, i) => (
          <div
            key={i}
            className={`group-item ${
              activeGroup?.name === g.name ? "active" : ""
            }`}
            onClick={() => setActiveGroup(g)}
          >
            <div
              className="group-icon"
              style={{ backgroundColor: g.color }}
            >
              {g.initials}
            </div>
            <span>{g.name}</span>
          </div>
        ))}
      </div>

      <button className="add-btn" onClick={openModal}>
        +
      </button>
    </aside>
  );
};

export default Sidebar;
