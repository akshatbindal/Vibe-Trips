import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ItineraryVariant, Hotel } from '../types';
import Button from './shared/Button';
import Card from './shared/Card';
import BookingModal from './BookingModal';
import { PencilIcon, SparklesIcon, InfoIcon } from './icons';
import { ICON_MAP } from '../constants';

interface ItineraryEditorProps {
  itinerary: ItineraryVariant;
  selectedHotel: Hotel | null;
  onConfirmBooking: () => void;
  onItineraryUpdate: (updatedItinerary: ItineraryVariant) => void;
}

const ItineraryEditor: React.FC<ItineraryEditorProps> = ({ itinerary, selectedHotel, onConfirmBooking, onItineraryUpdate }) => {
    const [prompt, setPrompt] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);
    const [updateMessage, setUpdateMessage] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [showBookingModal, setShowBookingModal] = useState(false);

    const handleUpdate = async () => {
        if (prompt.trim().length === 0) return;
        setIsUpdating(true);
        setUpdateMessage('Contacting Gemini with Google Search...');
        setError(null);
        
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

            const updatePrompt = `You are a travel agent assistant. Here is an existing travel itinerary:
            ${JSON.stringify(itinerary, null, 2)}

            ${selectedHotel ? `The user is staying at ${selectedHotel.name} and has requested the following changes:` : 'The user has not selected a hotel yet and has requested the following changes:'}
            "${prompt}"

            Please process this request. If the request requires current, real-world information (like finding specific events, checking opening times, or suggesting currently popular restaurants), use your Google Search tool.
            Your final output should be a single JSON object representing the *complete, updated itinerary*. It must be in the exact same format as the original itinerary provided above, including preserving the original "id" field: "${itinerary.id}" and the "heroImage" field. Do not include any other text, notes, or conversational filler in your response.`;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: updatePrompt,
                config: {
                    tools: [{googleSearch: {}}],
                    responseMimeType: 'application/json',
                },
            });
            
            setUpdateMessage('Applying final changes...');
            const updatedItinerary = JSON.parse(response.text);

            onItineraryUpdate(updatedItinerary);
            setPrompt('');
            setUpdateMessage('Itinerary updated successfully!');
            setTimeout(() => setUpdateMessage(''), 3000);

        } catch (e) {
            console.error("Failed to update itinerary:", e);
            setError("Sorry, we couldn't update the itinerary. The AI might be busy or the request was too complex. Please try a simpler change.");
        } finally {
            setIsUpdating(false);
        }
    };
    
    return (
        <>
            {showBookingModal && <BookingModal onConfirm={onConfirmBooking} onCancel={() => setShowBookingModal(false)} itinerary={itinerary} hotel={selectedHotel} />}
            <div className="max-w-4xl mx-auto animate-fade-in">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold tracking-tight">Finalize Your Itinerary</h1>
                    <p className="mt-2 text-lg text-gray-400">Review your plan and make final adjustments before booking.</p>
                </div>
                <div className="space-y-6">
                    <Card>
                        {itinerary.heroImage && (
                             <div className="relative">
                                <img src={itinerary.heroImage} alt={itinerary.name} className="w-full h-72 object-cover rounded-t-xl" />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-800/80 via-gray-800/20 to-transparent rounded-t-xl"></div>
                            </div>
                        )}
                        <div className="p-6">
                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">{itinerary.name}</h2>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {itinerary.tags.map(tag => <span key={tag} className="text-xs font-semibold bg-gray-700 text-gray-200 px-2 py-1 rounded-full">{tag}</span>)}
                            </div>
                        
                            <div className="space-y-6 mt-6">
                                {itinerary.days.map(day => (
                                <div key={day.day}>
                                    <h4 className="text-xl font-semibold mb-3 text-purple-300">Day {day.day}: {day.title}</h4>
                                    <div className="border-l-2 border-purple-500/30 pl-12 space-y-8 relative">
                                    {day.activities.map(activity => {
                                        const IconComponent = ICON_MAP[activity.icon] || SparklesIcon;
                                        return (
                                        <div key={activity.title} className="relative">
                                        <div className="absolute -left-[54px] top-0 h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center ring-4 ring-gray-800">
                                                <IconComponent className="w-5 h-5 text-purple-300" />
                                        </div>
                                        <p className="font-bold text-gray-400 text-sm">{activity.time}</p>
                                        <div className="flex justify-between items-center">
                                            <p className="font-semibold text-lg">{activity.title}</p>
                                            <div className="relative group">
                                                <InfoIcon className="w-5 h-5 text-gray-500 cursor-pointer" />
                                                <div className="absolute bottom-full right-0 mb-2 w-64 p-3 bg-gray-950 border border-gray-700 rounded-lg text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                                <p className="font-bold text-purple-400 mb-1">AI Rationale:</p>
                                                {activity.reason}
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-gray-400">{activity.description}</p>
                                        </div>
                                    )})}
                                    </div>
                                </div>
                                ))}
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="p-6">
                            <label htmlFor="prompt" className="flex items-center gap-2 font-semibold text-lg mb-2">
                                <PencilIcon className="w-6 h-6 text-purple-400" />
                                Request Changes (Optional)
                            </label>
                            <textarea
                                id="prompt"
                                rows={3}
                                className="block w-full rounded-md border-0 bg-white/5 p-3 text-white ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-purple-500 sm:text-sm sm:leading-6 placeholder:text-gray-500 disabled:opacity-50"
                                placeholder="e.g., 'Swap the cooking class for a boat tour' or 'Find a vegan restaurant for dinner on Day 2'."
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                disabled={isUpdating}
                            />
                            
                            {isUpdating && (
                                <div className="text-center py-6">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400 mx-auto"></div>
                                    <p className="mt-3 text-purple-300 font-semibold">{updateMessage}</p>
                                </div>
                            )}

                            {updateMessage && !isUpdating && (
                                <div className="mt-4 text-center text-green-400 bg-green-900/50 p-3 rounded-lg">
                                    {updateMessage}
                                </div>
                            )}

                            {error && (
                                <div className="mt-4 text-center text-red-400 bg-red-900/50 p-3 rounded-lg">
                                    {error}
                                </div>
                            )}

                            {!isUpdating && (
                                <div className="mt-6 flex justify-end">
                                    <Button onClick={handleUpdate} disabled={isUpdating || prompt.trim().length === 0}>
                                        Update Itinerary
                                    </Button>
                                </div>
                            )}
                        </div>
                    </Card>
                    
                    <div className="mt-8">
                        <Button onClick={() => setShowBookingModal(true)} size="lg" className="w-full">
                            Proceed to Book
                        </Button>
                        <p className="text-xs text-center text-gray-500 mt-3">Booking powered by EaseMyTrip (Simulated)</p>
                    </div>

                </div>
            </div>
        </>
    );
};

export default ItineraryEditor;