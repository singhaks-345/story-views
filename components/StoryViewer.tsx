import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { UserData } from '../types';
import StoryProgressBar from './StoryProgressBar';

const DEFAULT_STORY_DURATION = 5000; // 5 seconds

interface StoryViewerProps {
  users: UserData[];
  initialUserIndex: number;
  onClose: () => void;
}

const CloseIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

const StoryViewer: React.FC<StoryViewerProps> = ({ users, initialUserIndex, onClose }) => {
  const [currentUserIndex, setCurrentUserIndex] = useState(initialUserIndex);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Fix: Use ReturnType<typeof setTimeout> for the timer ref type, which is more environment-agnostic.
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentUser = users[currentUserIndex];
  const currentStory = currentUser?.stories[currentStoryIndex];
  const storyDuration = currentStory?.duration || DEFAULT_STORY_DURATION;
  
  const goToNextStory = useCallback(() => {
    if (currentStoryIndex < currentUser.stories.length - 1) {
      setCurrentStoryIndex(prev => prev + 1);
    } else if (currentUserIndex < users.length - 1) {
      setCurrentUserIndex(prev => prev + 1);
      setCurrentStoryIndex(0);
    } else {
      onClose();
    }
  }, [currentStoryIndex, currentUserIndex, users.length, currentUser?.stories.length, onClose]);

  const goToPreviousStory = useCallback(() => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1);
    } else if (currentUserIndex > 0) {
      const prevUserIndex = currentUserIndex - 1;
      setCurrentUserIndex(prevUserIndex);
      setCurrentStoryIndex(users[prevUserIndex].stories.length - 1);
    }
  }, [currentStoryIndex, currentUserIndex, users]);

  useEffect(() => {
    setIsLoading(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (!isPaused && currentStory) {
      timerRef.current = setTimeout(goToNextStory, storyDuration);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [currentStoryIndex, currentUserIndex, isPaused, goToNextStory, currentStory, storyDuration]);
  
  // Preload next image
  useEffect(() => {
    let nextStoryUrl: string | undefined;
    const user = users[currentUserIndex];
    if (currentStoryIndex < user.stories.length - 1) {
        nextStoryUrl = user.stories[currentStoryIndex + 1].url;
    } else if (currentUserIndex < users.length - 1) {
        nextStoryUrl = users[currentUserIndex + 1].stories[0].url;
    }
    
    if (nextStoryUrl) {
        const img = new Image();
        img.src = nextStoryUrl;
    }
  }, [currentUserIndex, currentStoryIndex, users]);


  const handleMouseDown = () => setIsPaused(true);
  const handleMouseUp = () => setIsPaused(false);

  const handleNavigation = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, currentTarget } = e;
    const { left, width } = currentTarget.getBoundingClientRect();
    const clickPosition = clientX - left;

    if (clickPosition < width * 0.3) {
      goToPreviousStory();
    } else {
      goToNextStory();
    }
  };

  if (!currentUser || !currentStory) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <div 
        className="relative w-full h-full max-w-md max-h-[95vh] sm:max-h-[800px] aspect-[9/16] bg-zinc-800 rounded-lg overflow-hidden select-none"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
      >
        <StoryProgressBar
          key={`${currentUserIndex}-${currentStoryIndex}`}
          storyCount={currentUser.stories.length}
          currentStoryIndex={currentStoryIndex}
          duration={storyDuration}
          isPaused={isPaused}
        />
        
        <div className="absolute top-6 left-4 right-4 flex items-center space-x-3 z-20">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover"/>
          <span className="text-white font-semibold text-sm">{currentUser.name}</span>
        </div>
        
        <button onClick={onClose} className="absolute top-6 right-4 z-20 text-white">
          <CloseIcon className="w-8 h-8"/>
        </button>

        <div className="absolute inset-0">
            {isLoading && (
              <div className="w-full h-full flex items-center justify-center bg-black">
                <div className="w-8 h-8 border-4 border-zinc-500 border-t-white rounded-full animate-spin"></div>
              </div>
            )}
            <img 
                key={currentStory.id}
                src={currentStory.url} 
                alt="Story content" 
                className={`w-full h-full object-cover ${isLoading ? 'hidden' : 'block animate-fade-in'}`}
                onLoad={() => setIsLoading(false)}
            />
        </div>

        <div 
          className="absolute inset-0 z-10"
          onClick={handleNavigation}
        ></div>
      </div>
    </div>
  );
};

export default StoryViewer;