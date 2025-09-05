import React from 'react';
import { FiPlus, FiX } from 'react-icons/fi';
import { addChat, deleteChat, generateUniqueId } from '../../utilities/localStorageUtils';

const ChatsSection = ({ allChats, setAllChats, currentChatId, setCurrentChatId }) => {

  const handleNewChat = () => {
    const newChatId = generateUniqueId();
    const newChat = {
      id: newChatId,
      name: "New Chat", // Temporary name, will be updated by AI
      messages: [
        { text: null, sender: "user", id: Date.now() + "-initial-user" },
        {
          text: "Hi, I'm Echo, your personal academic AI assistant. I can help you generate quizzes, flashcards, and notes. How can I help you today?",
          sender: "ai",
          id: Date.now() + "-initial-ai"
        }
      ],
      createdAt: new Date().toISOString()
    };
    const updatedChats = addChat(newChat);
    setAllChats(updatedChats);
    setCurrentChatId(newChatId);
  };

  const handleDeleteChat = (chatId) => {
    const updatedChats = deleteChat(chatId);
    setAllChats(updatedChats);
    // If the deleted chat was the currently active one, switch to the most recent chat
    if (currentChatId === chatId) {
      if (updatedChats.length > 0) {
        setCurrentChatId(updatedChats[updatedChats.length - 1].id);
      } else {
        setCurrentChatId(null); // No chats left
      }
    }
  };

  const handleChatClick = (chatId) => {
    setCurrentChatId(chatId);
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-md font-semibold text-stone-300">Chats</h3>
        <button onClick={handleNewChat} className="p-1 rounded hover:bg-stone-700" title="New Chat">
          <FiPlus size={16} />
        </button>
      </div>
      <ul>
        {allChats.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)).map(chat => (
          <li
            key={chat.id}
            className={`flex items-center justify-between py-1 px-2 rounded cursor-pointer text-sm ${chat.id === currentChatId ? 'bg-stone-700' : 'hover:bg-stone-700'}`}
          >
            <span onClick={() => handleChatClick(chat.id)} className="flex-grow">
              {chat.name}
            </span>
            <button
              onClick={() => handleDeleteChat(chat.id)}
              className="p-1 rounded hover:bg-red-700 text-stone-400 hover:text-white"
              title="Delete Chat"
            >
              <FiX size={14} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatsSection;