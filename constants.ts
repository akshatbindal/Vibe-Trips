import { Question, ItineraryVariant } from './types';
import { MapPinIcon, SparklesIcon, HeartIcon, BoltIcon, BuildingStorefrontIcon, CurrencyDollarIcon, SunIcon, MoonIcon, UserGroupIcon, GlobeAltIcon, PuzzlePieceIcon } from './components/icons';
import React from 'react';

export const QUESTIONS: Question[] = [
  {
    id: 'mustHaves',
    type: 'multi-select',
    text: 'For your perfect trip, pick up to 3 must-haves:',
    options: ['Food', 'History', 'Nature', 'Nightlife', 'Relaxation', 'Adventure'],
    maxSelections: 3,
  },
  {
    id: 'activityIntensity',
    type: 'slider',
    text: 'How packed do you like your days?',
    min: 0,
    max: 10,
    labels: { min: 'Relaxed Pace', max: 'Action-Packed' },
  },
  {
    id: 'foodRisk',
    type: 'slider',
    text: 'What\'s your food style?',
    min: 0,
    max: 10,
    labels: { min: 'Familiar Comforts', max: 'Daring & Exotic' },
  },
  {
    id: 'freeAfternoon',
    type: 'multiple-choice',
    text: 'You have a free afternoon. You choose to:',
    options: ['Join a cooking class', 'Stroll through local markets', 'Hike to a viewpoint', 'Visit a modern art museum'],
  },
];

export const LOADING_MESSAGES = [
  'Initializing AI Agent Swarm...',
  'Analyzing Vibe Profile...',
  'Constructing Prompt for Gemini...',
  'Generating Creative Itineraries...',
  'Parsing Structured JSON Output...',
  'Searching for perfect hotels...',
  'Grounding results with Google Maps...',
  'Generating inspirational cover art...',
  'Finalizing Itinerary Variants...',
  'Almost there...',
];


export const ICON_MAP: { [key: string]: React.ComponentType<{ className?: string }> } = {
  MapPin: MapPinIcon,
  Market: BuildingStorefrontIcon,
  Food: HeartIcon,
  Culture: PuzzlePieceIcon,
  History: GlobeAltIcon,
  Adventure: BoltIcon,
  Nature: SunIcon,
  Nightlife: MoonIcon,
  Relaxation: UserGroupIcon,
  Shopping: CurrencyDollarIcon,
  Art: SparklesIcon,
  Other: SparklesIcon,
};

export const MOCK_ITINERARIES: ItineraryVariant[] = [
  {
    id: 'vibe-a',
    name: 'The Culinary Explorer',
    description: 'A journey through the city\'s best flavors, from street food stalls to hidden gems.',
    tags: ['Foodie', 'Local Culture', 'Moderate Pace'],
    days: [
      {
        day: 1,
        title: 'Arrival & Market Discovery',
        activities: [
          { time: '2:00 PM', title: 'Check-in & Settle', description: 'Arrive at your boutique hotel.', reason: 'Chosen for its central location and excellent reviews from food lovers.', icon: 'MapPin' },
          { time: '4:00 PM', title: 'Spice Market Tour', description: 'An immersive tour of the oldest spice market.', reason: 'Your "Daring & Exotic" food preference suggests you\'ll love the vibrant atmosphere.', icon: 'Market' },
          { time: '7:00 PM', title: 'Street Food Crawl', description: 'Taste authentic local dishes with a guide.', reason: 'Directly matches your "Food" must-have and adventurous spirit.', icon: 'Food' },
        ],
      },
      {
        day: 2,
        title: 'Cooking & Culture',
        activities: [
          { time: '10:00 AM', title: 'Local Cooking Class', description: 'Learn to make regional specialties.', reason: 'A hands-on experience that aligns with your interest in "Food".', icon: 'Culture' },
          { time: '2:00 PM', title: 'Historic Old Town', description: 'Explore ancient architecture and shops.', reason: 'A great way to walk off lunch and soak in the city\'s history.', icon: 'History' },
          { time: '8:00 PM', title: 'Rooftop Dinner', description: 'Fine dining with a panoramic city view.', reason: 'A perfect blend of great food and a relaxing evening atmosphere.', icon: 'Nightlife' },
        ]
      }
    ],
  },
  {
    id: 'vibe-b',
    name: 'The Urban Adventurer',
    description: 'An action-packed itinerary balancing iconic sights with thrilling activities.',
    tags: ['Adventure', 'Sightseeing', 'Action-Packed'],
    days: [
      {
        day: 1,
        title: 'City Heights & Neon Nights',
        activities: [
          { time: '2:00 PM', title: 'Arrive & Gear Up', description: 'Check into a modern hotel near the action.', reason: 'Location is key for an action-packed schedule.', icon: 'MapPin' },
          { time: '4:00 PM', title: 'Skyscraper Summit', description: 'Ascend the city\'s tallest building for breathtaking views.', reason: 'Your "Action-Packed" preference points to high-energy activities like this.', icon: 'Adventure' },
          { time: '8:00 PM', title: 'Nightlife District Exploration', description: 'Experience the vibrant pulse of the city after dark.', reason: 'A direct match for your "Nightlife" must-have.', icon: 'Nightlife' },
        ]
      },
      {
        day: 2,
        title: 'Nature & Speed',
        activities: [
          { time: '9:00 AM', title: 'Urban Kayaking', description: 'Paddle down the city river for a unique perspective.', reason: 'Combines your "Adventure" and "Nature" interests perfectly.', icon: 'Nature' },
          { time: '1:00 PM', title: 'Food Truck Lunch', description: 'Quick and delicious lunch from popular food trucks.', reason: 'Fits the fast pace and your desire for authentic food experiences.', icon: 'Shopping' },
          { time: '3:00 PM', title: 'Electric Bike Tour', description: 'Cover more ground and discover hidden alleys.', reason: 'A high-energy way to see the city that matches your "Action-Packed" slider setting.', icon: 'Art' },
        ]
      }
    ]
  },
  {
    id: 'vibe-c',
    name: 'The Relaxation Ritual',
    description: 'Unwind and recharge with a curated blend of culture, nature, and tranquility.',
    tags: ['Relaxation', 'Nature', 'History'],
    days: [
       {
        day: 1,
        title: 'Serene Beginnings',
        activities: [
          { time: '3:00 PM', title: 'Spa Hotel Check-in', description: 'Settle into a hotel known for its wellness facilities.', reason: 'Directly caters to your "Relaxation" must-have.', icon: 'MapPin' },
          { time: '5:00 PM', title: 'Botanical Gardens Stroll', description: 'A peaceful walk among exotic plants.', reason: 'A calming activity that aligns with "Nature" and a "Relaxed Pace".', icon: 'Nature' },
          { time: '7:30 PM', title: 'Quiet Courtyard Dinner', description: 'Dine al fresco in a tranquil, hidden restaurant.', reason: 'Offers a high-quality but peaceful dining experience.', icon: 'Nightlife' },
        ]
      },
      {
        day: 2,
        title: 'Art & Reflection',
        activities: [
          { time: '10:30 AM', title: 'Museum of History', description: 'Explore the nation\'s past at your own pace.', reason: 'Matches your "History" interest and allows for a relaxed pace.', icon: 'History' },
          { time: '1:00 PM', title: 'Riverside Cafe Lunch', description: 'A long, leisurely lunch with a view.', reason: 'Your "Relaxed Pace" preference suggests avoiding rushed meals.', icon: 'Market' },
          { time: '4:00 PM', title: 'Afternoon Tea Ceremony', description: 'Experience a traditional and calming tea ritual.', reason: 'A unique cultural experience focused on mindfulness and relaxation.', icon: 'Relaxation' },
        ]
      }
    ]
  },
];