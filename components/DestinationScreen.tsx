import React, { useState } from 'react';
import { TripDetails } from '../types';
import Button from './shared/Button';
import Card from './shared/Card';
import { MapPinIcon } from './icons';

interface DestinationScreenProps {
  onSubmit: (details: TripDetails) => void;
  error?: string | null;
}

const DestinationScreen: React.FC<DestinationScreenProps> = ({ onSubmit, error }) => {
    const [destination, setDestination] = useState('');
    const [duration, setDuration] = useState(3);
    const [startDate, setStartDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (destination && duration && startDate) {
            onSubmit({ destination, duration: Number(duration), startDate });
        }
    };
    
    const today = new Date().toISOString().split('T')[0];
    const isFormValid = destination.trim() !== '' && duration > 0 && startDate !== '';

    return (
        <div className="max-w-xl mx-auto animate-fade-in">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight">Plan Your Adventure</h2>
                <p className="text-gray-400 mt-2">Where and when are you traveling?</p>
            </div>
            <Card>
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <label htmlFor="destination" className="block text-sm font-medium text-gray-300 mb-2">Destination</label>
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <MapPinIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                id="destination"
                                value={destination}
                                onChange={(e) => setDestination(e.target.value)}
                                className="block w-full rounded-md border-0 bg-white/5 py-2.5 pl-10 text-white ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-purple-500 placeholder:text-gray-500"
                                placeholder="e.g., Paris, France"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                             <label htmlFor="start-date" className="block text-sm font-medium text-gray-300 mb-2">Start Date</label>
                             <input
                                type="date"
                                id="start-date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                min={today}
                                className="block w-full rounded-md border-0 bg-white/5 py-2.5 px-3 text-white ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-purple-500"
                                required
                             />
                        </div>
                        <div>
                             <label htmlFor="duration" className="block text-sm font-medium text-gray-300 mb-2">Trip Length (Days)</label>
                             <input
                                type="number"
                                id="duration"
                                value={duration}
                                onChange={(e) => setDuration(parseInt(e.target.value, 10))}
                                min="1"
                                max="10"
                                className="block w-full rounded-md border-0 bg-white/5 py-2.5 px-3 text-white ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-purple-500"
                                required
                             />
                        </div>
                    </div>
                    {error && (
                        <div className="text-center text-red-400 bg-red-900/50 p-3 rounded-lg">
                            {error}
                        </div>
                    )}
                    <div className="pt-2">
                        <Button type="submit" className="w-full" disabled={!isFormValid}>
                            Generate Itineraries
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default DestinationScreen;
