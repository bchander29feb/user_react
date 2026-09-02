const Modal = ({ isOpen, isClose }) => {
  if (!isOpen) return;
  return (
    <>
      <div onClick={isClose} className="modal-wrapper">
        <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
          <div className="modal-white-wrpper">
            <h2> Title </h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint,
              culpa.
            </p>
            <button onClick={isClose}> Close </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
