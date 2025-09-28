
import React from 'react';

interface StoryProgressBarProps {
  storyCount: number;
  currentStoryIndex: number;
  duration: number;
  isPaused: boolean;
}

const StoryProgressBar: React.FC<StoryProgressBarProps> = ({ storyCount, currentStoryIndex, duration, isPaused }) => {
  return (
    <div className="absolute top-2 left-0 right-0 px-2 flex space-x-1 z-20">
      {Array.from({ length: storyCount }).map((_, index) => (
        <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
          {index < currentStoryIndex ? (
            <div className="h-full bg-white w-full"></div>
          ) : index === currentStoryIndex ? (
            <div 
              className={`h-full bg-white progress-bar-animate ${isPaused ? 'paused' : ''}`}
              style={{ animationDuration: `${duration}ms` }}
            ></div>
          ) : (
            <div className="h-full bg-white/30 w-full"></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StoryProgressBar;
