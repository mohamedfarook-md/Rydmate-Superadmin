import React from "react";

export default function Modal({ id, titleId, bodyId }) {
  return (
    <div id={id} className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title" id={titleId}>
            <i className="fa-solid fa-circle-info"></i> Details
          </h2>
          <button className="modal-close" onClick={() => window.closeModal(id)}>
            &times;
          </button>
        </div>
        <div className="modal-body" id={bodyId}></div>
      </div>
    </div>
  );
}
