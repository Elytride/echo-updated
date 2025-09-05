import React from 'react';
import FolderItem from './FolderItem';
import FileItem from './FileItem';

const FileTree = ({ items }) => {
  return (
    <ul className="mt-2">
      {items.map(item => (
        <li key={item.id}>
          {item.type === 'folder' ? (
            <FolderItem folder={item} />
          ) : (
            <FileItem file={item} />
          )}
        </li>
      ))}
    </ul>
  );
};

export default FileTree;