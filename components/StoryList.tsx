
import React from 'react';
import type { UserData } from '../types';

interface StoryListProps {
  users: UserData[];
  onStoryClick: (index: number) => void;
}

const StoryList: React.FC<StoryListProps> = ({ users, onStoryClick }) => {
  return (
    <div className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4">
      {users.map((user, index) => (
        <div 
          key={user.id} 
          className="flex flex-col items-center space-y-2 cursor-pointer group"
          onClick={() => onStoryClick(index)}
        >
          <div className="relative w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 group-hover:scale-105 transition-transform duration-200">
            <div className="bg-black p-1 rounded-full">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-full h-full object-cover rounded-full" 
              />
            </div>
          </div>
          <span className="text-xs text-zinc-300">{user.name}</span>
        </div>
      ))}
    </div>
  );
};

export default StoryList;
