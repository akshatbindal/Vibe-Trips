export enum AppState {
  WELCOME = 'WELCOME',
  QUESTIONNAIRE = 'QUESTIONNAIRE',
  DESTINATION = 'DESTINATION',
  GENERATING = 'GENERATING',
  HOTEL_SELECTION = 'HOTEL_SELECTION',
  RESULTS = 'RESULTS',
  EDIT_ITINERARY = 'EDIT_ITINERARY',
  CONFIRMED = 'CONFIRMED',
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'slider' | 'multi-select';
  text: string;
  options?: string[];
  maxSelections?: number;
  min?: number;
  max?: number;
  labels?: { min: string; max: string };
}

export type VibeProfile = Record<string, any>;

export interface TripDetails {
  destination: string;
  startDate: string;
  duration: number;
}

export interface Hotel {
  name: string;
  description: string;
  priceRangeINR: string;
  mapsUri: string;
}

export interface Activity {
  time: string;
  title:string;
  description: string;
  reason: string;
  icon: string;
}

export interface ItineraryVariant {
  id: string;
  name: string;
  description: string;
  tags: string[];
  days: {
    day: number;
    title: string;
    activities: Activity[];
  }[];
  heroImage?: string;
}