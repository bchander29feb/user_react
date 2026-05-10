const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div onClick={onClose} className="modalContainer">
      <div onClick={(e) => e.stopPropagation()} className="modalContent">
        {children}
      </div>
    </div>
  );
};

export default Modal;
