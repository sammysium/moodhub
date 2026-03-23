// This is from stackblitz direcly. modified a bit for curatech
// https://stackblitz.com/edit/vitejs-vite-qhqmg5?file=src%2Fcomponents%2FToast%2FToast.jsx

import React, { useEffect } from "react";
import "./Toast.css";
import { CheckCircle, TriangleAlert, X, XCircle } from "lucide-react";

interface IProps {
  message: string;
  type: string;
  onClose: () => void;
}

const Toast: React.FC<IProps> = ({ message, type, onClose }) => {
  const iconMap: Record<string, React.ReactNode> = {
    success: <CheckCircle />,
    failure: <XCircle />,
    warning: <TriangleAlert />,
  };

  const toastIcon = iconMap[type] || null;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 10000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast toast--${type}`} role="alert">
      <div className="toast-message">
        {toastIcon && (
          <div className="icon icon--lg icon--thumb">{toastIcon}</div>
        )}
        <p>{message}</p>
      </div>
      <button className="toast-close-btn" onClick={onClose}>
        <span className="icon">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </span>
      </button>
    </div>
  );
};

export default Toast;