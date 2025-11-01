import React from 'react';
import { SparklesIcon } from './icons';
import Button from './shared/Button';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <div className="bg-white/10 p-4 rounded-full text-purple-300 mb-6 inline-flex">
        <SparklesIcon className="w-8 h-8" />
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
        Vibe Trips
      </h1>
      <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-300">
        Answer a few questions to create your Vibe Profile. Our AI agents will craft personalized itineraries just for you, combining your preferences with your friends' for the ultimate group trip.
      </p>
      <div className="mt-10">
        <Button onClick={onStart} size="lg">
          Create Your Vibe Profile
        </Button>
      </div>
    </div>
  );
};

export default WelcomeScreen;