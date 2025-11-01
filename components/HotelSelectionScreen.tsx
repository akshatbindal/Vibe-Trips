import React from 'react';
import { Hotel } from '../types';
import Button from './shared/Button';
import Card from './shared/Card';
import { ExternalLinkIcon } from './icons';

interface HotelSelectionScreenProps {
  hotels: Hotel[];
  onHotelSelect: (hotel: Hotel) => void;
  onSkip: () => void;
}

const HotelSelectionScreen: React.FC<HotelSelectionScreenProps> = ({ hotels, onHotelSelect, onSkip }) => {
  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight">Choose Your Hotel</h1>
        <p className="mt-2 text-lg text-gray-400">Here are a few options we found for you using Google Maps.</p>
      </div>
      <div className="space-y-6">
        {hotels.map((hotel) => (
          <Card key={hotel.name}>
            <div className="p-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-purple-300">{hotel.name}</h2>
                  <p className="text-gray-400 mt-1">{hotel.description}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-lg font-semibold whitespace-nowrap">{hotel.priceRangeINR}</p>
                  <p className="text-sm text-gray-500">per night (est.)</p>
                </div>
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                 <a
                    href={hotel.mapsUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex-1"
                 >
                    <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
                        <ExternalLinkIcon className="w-5 h-5" />
                        View on Map
                    </Button>
                </a>
                <Button onClick={() => onHotelSelect(hotel)} className="w-full sm:w-auto flex-1">
                  Select & Continue
                </Button>
              </div>
            </div>
          </Card>
        ))}
        <div className="mt-8 border-t border-white/10 pt-6 text-center">
            <p className="text-gray-400 mb-3">Don't need a hotel right now?</p>
            <Button onClick={onSkip} variant="secondary">
                Skip Hotel Selection
            </Button>
        </div>
      </div>
    </div>
  );
};

export default HotelSelectionScreen;