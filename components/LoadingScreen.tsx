import React, { useState, useEffect } from 'react';
import { LOADING_MESSAGES } from '../constants';
import { SparklesIcon } from './icons';

const LoadingScreen: React.FC = () => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex(prevIndex => {
        if (prevIndex < LOADING_MESSAGES.length - 1) {
          return prevIndex + 1;
        }
        return prevIndex;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-spin"></div>
        <div className="absolute inset-1.5 bg-gray-900 rounded-full flex items-center justify-center">
          <SparklesIcon className="w-12 h-12 text-purple-400 animate-pulse" />
        </div>
      </div>
      <h2 className="text-3xl font-bold mt-8 tracking-tight">Our AI Agents Are At Work...</h2>
      <div className="mt-4 w-full max-w-md h-8 text-center">
          <p key={currentMessageIndex} className="text-gray-300 text-lg animate-fade-in">
              {LOADING_MESSAGES[currentMessageIndex]}
          </p>
      </div>
    </div>
  );
};

export default LoadingScreen;