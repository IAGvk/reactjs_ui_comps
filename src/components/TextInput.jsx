import React from "react";

function TextInput({ label, name, placeholder, className, wrapperClass }) {
  return (
    <div className={wrapperClass}>
      {label && <label className="mb-2 block text-primary">{label}</label>}
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        className={`input-text ${className}`}
      />
    </div>
  );
}

export default TextInput;
