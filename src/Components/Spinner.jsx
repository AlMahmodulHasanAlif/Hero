import React from "react";

const Spinner = ({ show }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <span className="loading loading-spinner text-primary w-12 h-12"></span>
    </div>
  );
};

export default Spinner;
