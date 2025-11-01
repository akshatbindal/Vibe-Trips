import React, { useState } from 'react';
import { ItineraryVariant } from '../types';
import Button from './shared/Button';
import Card from './shared/Card';
import { InfoIcon, SparklesIcon } from './icons';
import GraphVisualizer from './GraphVisualizer';
import Slider from './shared/Slider';
import { ICON_MAP } from '../constants';

interface ItineraryViewProps {
  itineraries: ItineraryVariant[];
  onEditRequest: (itinerary: ItineraryVariant) => void;
}

const ItineraryView: React.FC<ItineraryViewProps> = ({ itineraries, onEditRequest }) => {
  const [selectedVariant, setSelectedVariant] = useState(itineraries[0]);
  const [reranking, setReranking] = useState(false);

  const handleSliderChange = () => {
    setReranking(true);
    setTimeout(() => setReranking(false), 1000);
  }
  
  if (!selectedVariant) {
    return null; // or a loading/empty state
  }

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight">Your Personalized Itineraries</h1>
        <p className="mt-2 text-lg text-gray-400">Crafted by Gemini based on your Vibe Profile.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Panel: Controls and Variants */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Card>
            <div className="p-5">
              <h3 className="font-bold text-xl mb-4">Choose Your Vibe</h3>
              <div className="space-y-3">
                {itineraries.map(variant => (
                    <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        className={`w-full h-24 rounded-lg text-left transition-all duration-300 overflow-hidden relative group focus:outline-none ring-2 ${selectedVariant.id === variant.id ? 'ring-purple-500 scale-105' : 'ring-transparent hover:ring-purple-600'}`}
                    >
                        {variant.heroImage && (
                            <img src={variant.heroImage} alt={variant.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20"></div>
                        <div className="relative h-full flex flex-col justify-end p-3 text-white">
                            <p className="font-bold">{variant.name}</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {variant.tags.slice(0, 2).map(tag => <span key={tag} className="text-xs font-medium bg-white/20 text-white px-1.5 py-0.5 rounded-full">{tag}</span>)}
                            </div>
                        </div>
                    </button>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-5">
              <h3 className="font-bold text-xl mb-4">Adjust Your Trip</h3>
              <div className="space-y-4">
                <Slider label="Budget" min={1} max={5} defaultValue={3} onChange={handleSliderChange} moneyMode />
                <Slider label="Pace" min={0} max={10} defaultValue={5} onChange={handleSliderChange} labels={{ min: 'Relaxed', max: 'Packed' }}/>
              </div>
               {reranking && <p className="text-sm text-purple-400 mt-4 text-center animate-pulse">AI is re-ranking options...</p>}
               <div className="mt-6 border-t border-white/10 pt-4">
                 <h3 className="font-bold text-lg mb-2">Preference Graph</h3>
                 <div className="h-40 bg-gray-900/50 rounded-lg overflow-hidden">
                    <GraphVisualizer />
                </div>
               </div>
            </div>
          </Card>
          
          <Button onClick={() => onEditRequest(selectedVariant)} size="lg" className="w-full">
            Finalize & Edit Itinerary
          </Button>

        </div>

        {/* Right Panel: Selected Itinerary Details */}
        <div className="lg:col-span-8">
          <Card>
            <div className="p-6">
              <div className="mb-4">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">{selectedVariant.name}</h2>
                <p className="text-gray-400">{selectedVariant.description}</p>
              </div>
              
              <div className="space-y-6">
                {selectedVariant.days.map(day => (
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
        </div>
      </div>
    </div>
  );
};

export default ItineraryView;