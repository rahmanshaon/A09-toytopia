import React from "react";

const TryNowModal = ({ isOpen, onClose, onSubmit, toyName, user }) => {
  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(event);
  };

  return (
    <dialog id="try_now_modal" className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-2xl mb-4">Request a Trial</h3>
        <p className="mb-6">
          Request a trial for the{" "}
          <strong>{toyName}</strong>.
        </p>
        <form onSubmit={handleSubmit}>
          {/* Form Fields */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              type="text"
              name="name"
              defaultValue={user?.displayName}
              className="input w-full focus:outline-none focus:ring-0"
              readOnly
            />
          </div>
          <div className="form-control mt-4">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              name="email"
              defaultValue={user?.email}
              className="input w-full focus:outline-none focus:ring-0"
              readOnly
            />
          </div>
          {/* Modal Actions */}
          <div className="modal-action">
            <button type="button" onClick={onClose} className="btn">
              Cancel
            </button>
            <button type="submit" className="btn btn-gradient">
              Submit Request
            </button>
          </div>
        </form>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
};

export default TryNowModal;
