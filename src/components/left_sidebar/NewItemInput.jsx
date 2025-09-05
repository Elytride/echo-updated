import React, { useState, useRef, useEffect } from 'react';
import { FiCheck, FiX } from 'react-icons/fi';

const NewItemInput = ({ onSave, onCancel, placeholder, initialValue = '' }) => {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSave(value);
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <div className="flex items-center py-1 px-2 text-sm">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-1 bg-stone-700 text-stone-100 border border-stone-600 rounded px-2 py-1 focus:outline-none focus:border-blue-500"
      />
      <button onClick={() => onSave(value)} className="ml-2 p-1 rounded hover:bg-stone-700 text-green-400" title="Save">
        <FiCheck size={16} />
      </button>
      <button onClick={onCancel} className="ml-1 p-1 rounded hover:bg-stone-700 text-red-400" title="Cancel">
        <FiX size={16} />
      </button>
    </div>
  );
};

export default NewItemInput;