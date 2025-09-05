import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiPlus, FiFolder, FiFile } from 'react-icons/fi';
import MyItemsSection from './MyItemsSection';
import CollaborativeItemsSection from './CollaborativeItemsSection';
import ChatsSection from './ChatsSection';

const LeftSidebar = ({ isSidebarOpen, toggleSidebar, allChats, setAllChats, currentChatId, setCurrentChatId }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <AnimatePresence>
      {(isSidebarOpen || !isMobile) && ( // Always render on desktop, or if open on mobile
        <motion.div
          initial={isMobile ? { x: '-100%' } : false} // Only animate on mobile
          animate={isMobile ? { x: 0 } : false}
          exit={isMobile ? { x: '-100%' } : false}
          transition={isMobile ? { duration: 0.2, ease: 'easeOut' } : false}
          className="flex flex-col bg-stone-800 text-stone-100 w-64 h-full shadow-lg z-30"
        >
          <div className="flex items-center justify-between p-4 border-b border-stone-700">
            <h2 className="text-lg font-bold">Echo Workspace</h2>
            {isMobile && ( // Only show collapse button on mobile
              <button onClick={toggleSidebar} className="p-1 rounded-full hover:bg-stone-700">
                <FiChevronLeft size={20} />
              </button>
            )}
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <MyItemsSection />
            <CollaborativeItemsSection />
            <ChatsSection
              allChats={allChats}
              setAllChats={setAllChats}
              currentChatId={currentChatId}
              setCurrentChatId={setCurrentChatId}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LeftSidebar;