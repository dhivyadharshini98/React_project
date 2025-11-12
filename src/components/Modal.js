import React, { useState } from "react";


const colors = ["#a47cf3", "#ff66e0", "#42e8f4", "#f28c64", "#0047ff", "#7a8cff"];

const Modal = ({ close, addGroup }) => {
  const [name, setName] = useState("");
  const [color, setColor] = useState(colors[0]);

  return (
    <div className="modal-overlay" onClick={close}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Create New Group</h3>

        <input
          type="text"
          placeholder="Group Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="color-label">Choose colour</label>
        <div className="color-picker">
          {colors.map((c, i) => (
            <div
              key={i}
              className={`color-circle ${color === c ? "selected" : ""}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
            ></div>
          ))}
        </div>

        <div className="modal-actions">
          <button onClick={() => addGroup(name, color)}>Create</button>
          <button onClick={close} className="cancel">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
