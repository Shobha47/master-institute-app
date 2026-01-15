"use client"
import React from "react";
import Button from "../ui/button/Button";
import { useEffect } from "react";

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string; // Additional custom classes for styling
  desc?: string; // Description text
  oncloseModal: () => void
}

const ModalCard: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
  oncloseModal,
}) => {
    // Disable background scroll on mount, restore on unmount
  useEffect(() => {
    // Save original overflow value
    const originalStyle = window.getComputedStyle(document.body).overflow;
    // Prevent scroll
    document.body.style.overflow = "hidden";

    // Cleanup: restore original overflow
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return (
    // Overlay background only
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-gray-400/50 backdrop-blur-[32px]">
      {/* Modal card */}
      <div
        className={`relative w-full max-w-3xl mx-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 ${className}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h3>
          <button
            onClick={oncloseModal}
            className="text-gray-400 hover:text-gray-800 dark:hover:text-white text-xl font-bold"
          >
            &times;
          </button>
        </div>

        {/* Optional Description */}
        {desc && (
          <div className="px-6 pt-2 text-sm text-gray-500 dark:text-gray-400">
            {desc}
          </div>
        )}

        {/* Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
        <div className="flex justify-between items-center px-6 py-4 border-t border-gray-100 dark:border-gray-700"></div>
      </div>
    </div>
  );
};

export default ModalCard;
