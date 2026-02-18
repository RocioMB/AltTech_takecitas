import React, { useEffect } from 'react';

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgClass = type === 'error' ? 'bg-danger' : 'bg-success';

  return (
    <div className={`toast show align-items-center text-white ${bgClass} border-0 position-fixed top-0 end-0 m-3`}
         style={{ zIndex: 1100, minWidth: '250px' }} role="alert">
      <div className="d-flex">
        <div className="toast-body">{message}</div>
        <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={onClose}></button>
      </div>
    </div>
  );
};
export default Toast;