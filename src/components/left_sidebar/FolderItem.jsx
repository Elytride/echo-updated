import React, { useState } from 'react';
import { FiChevronRight, FiChevronDown, FiFolder } from 'react-icons/fi';
import FileTree from './FileTree';

const FolderItem = ({ folder }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <div
        className="flex items-center py-1 px-2 rounded hover:bg-stone-700 cursor-pointer text-sm"
        onClick={toggleOpen}
      >
        {isOpen ? <FiChevronDown size={16} /> : <FiChevronRight size={16} />}
        <FiFolder size={16} className="ml-1 mr-2" />
        <span>{folder.name}</span>
      </div>
      {isOpen && (
        <div className="ml-4">
          <FileTree items={folder.children} />
        </div>
      )}
    </div>
  );
};

export default FolderItem;