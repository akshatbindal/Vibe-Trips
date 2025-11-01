
import React from 'react';
import Button from './shared/Button';

interface ConfirmationScreenProps {
  onRestart: () => void;
}

const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({ onRestart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center animate-fade-in">
      <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-6">
        <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-5xl font-extrabold tracking-tight">Booking Confirmed!</h1>
      <p className="mt-4 max-w-xl text-lg text-gray-300">
        Your trip is booked! We've sent the itinerary and confirmations to your email. Get ready for an adventure tailored just for you.
      </p>
      <div className="mt-10">
        <Button onClick={onRestart} size="lg" variant="secondary">
          Plan Another Trip
        </Button>
      </div>
    </div>
  );
};

export default ConfirmationScreen;
