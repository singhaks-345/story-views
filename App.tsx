
import React, { useState, useEffect } from 'react';
import { usersWithStories } from './data/stories';
import type { UserData } from './types';
import StoryList from './components/StoryList';
import StoryViewer from './components/StoryViewer';

const App: React.FC = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [activeUserIndex, setActiveUserIndex] = useState<number | null>(null);

  useEffect(() => {
    setUsers(usersWithStories);
  }, []);

  const openStories = (index: number) => {
    setActiveUserIndex(index);
  };

  const closeStories = () => {
    setActiveUserIndex(null);
  };

  return (
    <div className="relative h-screen overflow-hidden bg-zinc-900 flex flex-col items-center">
      <div className="w-full max-w-md h-full bg-black flex flex-col">
        <header className="p-4 border-b border-zinc-700">
          <h1 className="text-2xl font-bold text-white tracking-wider">Stories</h1>
        </header>
        <main className="flex-grow p-4 overflow-y-auto">
           <StoryList users={users} onStoryClick={openStories} />
           <div className="text-zinc-400 mt-8 text-center">
            <p>Welcome to the React Story Viewer.</p>
            <p>Click on a user's avatar to view their stories.</p>
           </div>
        </main>
      </div>

      {activeUserIndex !== null && (
        <StoryViewer 
          users={users} 
          initialUserIndex={activeUserIndex} 
          onClose={closeStories} 
        />
      )}
    </div>
  );
};

export default App;
