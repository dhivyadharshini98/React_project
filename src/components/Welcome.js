import React from "react";

const Welcome = () => (
  <div className="welcome-page">
    <div className="welcome-content">
      <img
        src="/notebook.png"
        alt="Pocket Notes Illustration"
        className="welcome-image"
      />
      <h1>Pocket Notes</h1>
      <p>
        Send and receive messages without keeping your phone online. <br />
        Use Pocket Notes on up to 4 linked devices and 1 mobile phone.
      </p>
    </div>

    <p className="end-encrypted">
      <img src="/lock.png" alt="Vector Icon" className="vector-img" />
      end-to-end encrypted
    </p>
  </div>
);

export default Welcome;
