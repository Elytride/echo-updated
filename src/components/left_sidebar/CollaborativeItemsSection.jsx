import React, { useState, useEffect } from 'react';
import { FiFolder, FiFile } from 'react-icons/fi';
import FileTree from './FileTree';
import NewItemInput from './NewItemInput';
import { getCollaborativeItems, addCollaborativeItem, generateUniqueId } from '../../utilities/localStorageUtils';

const CollaborativeItemsSection = () => {
  const [collaborativeItems, setCollaborativeItems] = useState([]);
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);

  useEffect(() => {
    setCollaborativeItems(getCollaborativeItems());
  }, []);

  const handleNewFile = () => {
    setIsCreatingFile(true);
    setIsCreatingFolder(false);
  };

  const handleNewFolder = () => {
    setIsCreatingFolder(true);
    setIsCreatingFile(false);
  };

  const handleSaveNewFile = (fileName) => {
    if (fileName) {
      const [name, format] = fileName.split('.');
      if (name && format) {
        const newItem = {
          id: generateUniqueId(),
          name: name,
          type: 'file',
          format: format,
          content: '',
        };
        setCollaborativeItems(addCollaborativeItem(null, newItem));
        setIsCreatingFile(false);
      } else {
        alert('Invalid file name format. Please use "name.format" (e.g., SharedDoc.txt)');
      }
    } else {
      setIsCreatingFile(false);
    }
  };

  const handleSaveNewFolder = (folderName) => {
    if (folderName) {
      const newItem = {
        id: generateUniqueId(),
        name: folderName,
        type: 'folder',
        children: [],
      };
      setCollaborativeItems(addCollaborativeItem(null, newItem));
      setIsCreatingFolder(false);
    } else {
      setIsCreatingFolder(false);
    }
  };

  const handleCancelNewItem = () => {
    setIsCreatingFile(false);
    setIsCreatingFolder(false);
  };

  return (
    <div className="p-4 border-b border-stone-700">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-md font-semibold text-stone-300">Collaborative items</h3>
        <div className="flex space-x-2">
          <button onClick={handleNewFile} className="p-1 rounded hover:bg-stone-700" title="New File">
            <FiFile size={16} />
          </button>
          <button onClick={handleNewFolder} className="p-1 rounded hover:bg-stone-700" title="New Folder">
            <FiFolder size={16} />
          </button>
        </div>
      </div>
      {isCreatingFile && (
        <NewItemInput
          onSave={handleSaveNewFile}
          onCancel={handleCancelNewItem}
          placeholder="New file name.format"
        />
      )}
      {isCreatingFolder && (
        <NewItemInput
          onSave={handleSaveNewFolder}
          onCancel={handleCancelNewItem}
          placeholder="New folder name"
        />
      )}
      <FileTree items={collaborativeItems} />
    </div>
  );
};

export default CollaborativeItemsSection;