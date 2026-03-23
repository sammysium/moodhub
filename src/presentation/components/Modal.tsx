import React from "react";

interface IProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

const Modal: React.FC<IProps> = ({ isOpen, onClose, title, subtitle, children }) => {
  if (!isOpen) return null;

  return (
   <div
  className="fixed inset-0 bg-black/10 backdrop-blur-sm flex items-center justify-center z-50 px-4"
  onClick={(e) => e.target === e.currentTarget && onClose()}
>
      <div className="bg-white border border-black-300 rounded-3xl shadow-xl w-full max-w-md p-6 relative">

        <div className="flex items-center justify-between mb-6">
          <div>
            {title && <h2 className="text-lg font-semibold text-gray-700">{title}</h2>}
            {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition"
          >
            ✕
          </button>
        </div>

        {children}

      </div>
    </div>
  );
};

export default Modal;