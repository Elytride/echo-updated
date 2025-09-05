import React from 'react';
import { FiFile } from 'react-icons/fi';

const FileItem = ({ file }) => {
  return (
    <div className="flex items-center py-1 px-2 rounded hover:bg-stone-700 cursor-pointer text-sm">
      <FiFile size={16} className="mr-2" />
      <span>{file.name}.{file.format}</span>
    </div>
  );
};

export default FileItem;