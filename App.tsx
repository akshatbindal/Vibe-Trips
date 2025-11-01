import React, { useState } from 'react';
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { AppState, ItineraryVariant, VibeProfile, TripDetails, Hotel } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import Questionnaire from './components/Questionnaire';
import LoadingScreen from './components/LoadingScreen';
import ItineraryView from './components/ItineraryView';
import ConfirmationScreen from './components/ConfirmationScreen';
import ItineraryEditor from './components/ItineraryEditor';
import DestinationScreen from './components/DestinationScreen';
import HotelSelectionScreen from './components/HotelSelectionScreen';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [vibeProfile, setVibeProfile] = useState<VibeProfile | null>(null);
  const [tripDetails, setTripDetails] = useState<TripDetails | null>(null);
  const [itineraries, setItineraries] = useState<ItineraryVariant[]>([]);
  const [selectedItinerary, setSelectedItinerary] = useState<ItineraryVariant | null>(null);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => {
    setAppState(AppState.QUESTIONNAIRE);
  };

  const findHotels = async (details: TripDetails, profile: VibeProfile) => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const prompt = `Based on a user's trip to ${details.destination} for ${details.duration} days, find 3 distinct hotel recommendations.
        The user's vibe profile is:
        - Must-haves: ${profile.mustHaves?.join(', ') || 'None'}
        - Desired Pace: ${profile.activityIntensity > 7 ? 'Action-Packed' : profile.activityIntensity < 4 ? 'Relaxed' : 'Moderate'}.
        - Food Style: ${profile.foodRisk > 7 ? 'Daring & Exotic' : 'Familiar Comforts'}.
        
        Use Google Maps to find suitable hotels. For each hotel, provide its name, a short description, an estimated price range per night in Indian Rupees (INR), and its Google Maps URI.

        Return the result as a JSON array of objects. Each object MUST have the following keys: "name", "description", "priceRangeINR", "mapsUri".
        Do not include any text, notes, or explanations outside of the JSON array structure. The response should start with '[' and end with ']'.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                tools: [{googleMaps: {}}],
            },
        });

        const responseText = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
        const foundHotels = JSON.parse(responseText);
        setHotels(foundHotels);
        setAppState(AppState.HOTEL_SELECTION);
    } catch (e) {
        console.error("Failed to find hotels:", e);
        setError('Sorry, we couldn\'t find hotels for your trip. Please try a different destination.');
        setAppState(AppState.DESTINATION);
    }
  };

  const generateItineraries = async (profile: VibeProfile, details: TripDetails) => {
    setAppState(AppState.GENERATING);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      
      const schema = {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        reason: { type: Type.STRING },
                        icon: {
                          type: Type.STRING,
                          description: "A keyword for the activity type. Choose from: MapPin, Market, Food, Culture, History, Adventure, Nature, Nightlife, Relaxation, Art, Shopping, Other"
                        }
                      },
                      required: ['time', 'title', 'description', 'reason', 'icon']
                    }
                  }
                },
                required: ['day', 'title', 'activities']
              }
            }
          },
          required: ['id', 'name', 'description', 'tags', 'days']
        }
      };

      const prompt = `You are an expert travel agent. A user has provided their travel preferences for an upcoming trip. Your task is to generate 3 distinct, creative, and personalized travel itineraries.

      Trip Details:
      - Destination: ${details.destination}
      - Trip Duration: ${details.duration} days
      - Start Date: ${details.startDate}

      User Preferences:
      - Must-haves: ${profile.mustHaves?.join(', ') || 'None'}
      - Activity Intensity (0=Relaxed, 10=Action-Packed): ${profile.activityIntensity}
      - Food Style (0=Familiar, 10=Daring): ${profile.foodRisk}
      - Free Afternoon Choice: ${profile.freeAfternoon}
  
      Based on all this information, create three unique itineraries for ${details.destination}. Each itinerary should have a distinct name, a short description, and a few descriptive tags. Each itinerary must span exactly ${details.duration} days. For each activity, provide a realistic time, title, description, a "reason" explaining why this activity was chosen for the user based on their profile, and an icon keyword.
  
      Return the output as a JSON object that strictly adheres to the provided schema. Do not include any text, notes, or explanations outside of the JSON structure.
      `;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: schema,
        }
      });

      const generatedItineraries: ItineraryVariant[] = JSON.parse(response.text);

      const itinerariesWithImages = await Promise.all(
        generatedItineraries.map(async (itinerary) => {
          const imagePrompt = `A stunning, vibrant, high-quality travel photograph that captures the essence of a trip to ${details.destination}. The itinerary is named "${itinerary.name}" and is described as "${itinerary.description}". Key themes are ${itinerary.tags.join(', ')}. Evoke a sense of wonder and excitement. Photorealistic, cinematic lighting.`;
          
          const imageResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [{ text: imagePrompt }] },
            config: { responseModalities: [Modality.IMAGE] },
          });

          const part = imageResponse.candidates?.[0]?.content?.parts?.[0];
          if (part?.inlineData) {
            const base64ImageBytes = part.inlineData.data;
            const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
            return { ...itinerary, heroImage: imageUrl };
          }
          return itinerary;
        })
      );

      setItineraries(itinerariesWithImages);
      await findHotels(details, profile);

    } catch (e) {
      console.error(e);
      setError('Sorry, our AI agents are a bit busy. Please try again in a moment.');
      setAppState(AppState.DESTINATION); 
    }
  };

  const handleQuestionnaireComplete = (profile: VibeProfile) => {
    setVibeProfile(profile);
    setAppState(AppState.DESTINATION);
  };
  
  const handleDestinationSubmit = (details: TripDetails) => {
    if (!vibeProfile) {
      setError('Vibe profile not found. Please start over.');
      setAppState(AppState.WELCOME);
      return;
    }
    setTripDetails(details);
    generateItineraries(vibeProfile, details);
  };
  
  const handleHotelSelected = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setAppState(AppState.RESULTS);
  };

  const handleSkipHotelSelection = () => {
    setSelectedHotel(null);
    setAppState(AppState.RESULTS);
  };

  const handleEditRequest = (itinerary: ItineraryVariant) => {
    setSelectedItinerary(itinerary);
    setAppState(AppState.EDIT_ITINERARY);
  };

  const handleItineraryUpdate = (updatedItinerary: ItineraryVariant) => {
    const updatedItineraries = itineraries.map(it => it.id === updatedItinerary.id ? updatedItinerary : it);
    setItineraries(updatedItineraries);
    setSelectedItinerary(updatedItinerary);
  };

  const handleBookingConfirmed = () => {
    setAppState(AppState.CONFIRMED);
  };
    
  const handleRestart = () => {
    setVibeProfile(null);
    setTripDetails(null);
    setItineraries([]);
    setSelectedItinerary(null);
    setHotels([]);
    setSelectedHotel(null);
    setError(null);
    setAppState(AppState.WELCOME);
  }

  const renderContent = () => {
    switch (appState) {
      case AppState.WELCOME:
        return <WelcomeScreen onStart={handleStart} />;
      case AppState.QUESTIONNAIRE:
        return <Questionnaire onComplete={handleQuestionnaireComplete} />;
      case AppState.DESTINATION:
        return <DestinationScreen onSubmit={handleDestinationSubmit} error={error} />;
      case AppState.GENERATING:
        return <LoadingScreen />;
      case AppState.HOTEL_SELECTION:
        return <HotelSelectionScreen hotels={hotels} onHotelSelect={handleHotelSelected} onSkip={handleSkipHotelSelection} />;
      case AppState.RESULTS:
        return <ItineraryView itineraries={itineraries} onEditRequest={handleEditRequest} />;
      case AppState.EDIT_ITINERARY:
        return <ItineraryEditor 
                  itinerary={selectedItinerary!} 
                  selectedHotel={selectedHotel} 
                  onConfirmBooking={handleBookingConfirmed}
                  onItineraryUpdate={handleItineraryUpdate}
                />;
      case AppState.CONFIRMED:
        return <ConfirmationScreen onRestart={handleRestart}/>;
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white selection:bg-purple-500 selection:text-white">
      <div className="relative isolate min-h-screen">
        <div 
          className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]" 
          aria-hidden="true"
        >
          <div 
            className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]" 
            style={{
              clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
            }}
          ></div>
        </div>
        <main className="container mx-auto px-4 py-8">
          {renderContent()}
        </main>
        <footer className="text-center text-gray-500 text-sm pb-4">
            Powered by EaseMyTrip
        </footer>
      </div>
    </div>
  );
};

export default App;