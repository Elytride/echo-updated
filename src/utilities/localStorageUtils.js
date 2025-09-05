const MY_ITEMS_KEY = 'echo_my_items';
const COLLABORATIVE_ITEMS_KEY = 'echo_collaborative_items';
const CHATS_KEY = 'echo_chats';

const initialMyItems = [
  {
    id: '1',
    name: 'Documents',
    type: 'folder',
    children: [
      { id: '1.1', name: 'Meeting Notes', type: 'file', format: 'md', content: '# Meeting Notes\n\n- Discussed project roadmap\n- Assigned tasks' },
      { id: '1.2', name: 'Project Plan', type: 'file', format: 'pdf', content: 'Binary content for PDF' },
    ],
  },
  {
    id: '2',
    name: 'Images',
    type: 'folder',
    children: [
      { id: '2.1', name: 'Screenshot', type: 'file', format: 'png', content: 'Binary content for PNG' },
    ],
  },
  { id: '3', name: 'Readme', type: 'file', format: 'md', content: '# Readme\n\nThis is a sample readme file.' },
];

const initialCollaborativeItems = [
  {
    id: 'c1',
    name: 'Shared Projects',
    type: 'folder',
    children: [
      { id: 'c1.1', name: 'Team Report', type: 'file', format: 'docx', content: 'Binary content for DOCX' },
      { id: 'c1.2', name: 'Presentation', type: 'file', format: 'pptx', content: 'Binary content for PPTX' },
    ],
  },
  { id: 'c2', name: 'Brainstorming', type: 'file', format: 'md', content: '# Brainstorming Ideas\n\n- Idea 1\n- Idea 2' },
];

const initialChats = []; // Start with an empty array, as chats will be dynamically created and titled.

const getItems = (key, initialData) => {
  const items = localStorage.getItem(key);
  if (items) {
    return JSON.parse(items);
  }
  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
};

export const getMyItems = () => getItems(MY_ITEMS_KEY, initialMyItems);
export const getCollaborativeItems = () => getItems(COLLABORATIVE_ITEMS_KEY, initialCollaborativeItems);
export const getChats = () => getItems(CHATS_KEY, initialChats);

const saveItems = (key, items) => {
  localStorage.setItem(key, JSON.stringify(items));
};

export const saveMyItems = (items) => saveItems(MY_ITEMS_KEY, items);
export const saveCollaborativeItems = (items) => saveItems(COLLABORATIVE_ITEMS_KEY, items);
export const saveChats = (chats) => saveItems(CHATS_KEY, chats);

// Helper to find an item by ID in a nested structure
const findItemById = (items, id) => {
  for (const item of items) {
    if (item.id === id) {
      return item;
    }
    if (item.type === 'folder' && item.children) {
      const found = findItemById(item.children, id);
      if (found) {
        return found;
      }
    }
  }
  return null;
};

// Helper to add an item to a specific folder or root
const addItem = (items, parentId, newItem) => {
  if (!parentId) {
    return [...items, newItem];
  }

  const updatedItems = items.map(item => {
    if (item.id === parentId && item.type === 'folder') {
      return {
        ...item,
        children: [...(item.children || []), newItem],
      };
    }
    if (item.type === 'folder' && item.children) {
      return {
        ...item,
        children: addItem(item.children, parentId, newItem),
      };
    }
    return item;
  });
  return updatedItems;
};

export const addMyItem = (parentId, newItem) => {
  const currentItems = getMyItems();
  const updatedItems = addItem(currentItems, parentId, newItem);
  saveMyItems(updatedItems);
  return updatedItems;
};

export const addCollaborativeItem = (parentId, newItem) => {
  const currentItems = getCollaborativeItems();
  const updatedItems = addItem(currentItems, parentId, newItem);
  saveCollaborativeItems(updatedItems);
  return updatedItems;
};

export const addChat = (newChat) => {
  const currentChats = getChats();
  const updatedChats = [...currentChats, { ...newChat, createdAt: new Date().toISOString() }];
  saveChats(updatedChats);
  return updatedChats;
};

export const deleteChat = (chatId) => {
  const currentChats = getChats();
  const updatedChats = currentChats.filter(chat => chat.id !== chatId);
  saveChats(updatedChats);
  return updatedChats;
};

// Helper to generate a unique ID
export const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};