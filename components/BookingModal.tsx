import React, { useState } from 'react';
import Button from './shared/Button';
import Card from './shared/Card';
import { CreditCardIcon } from './icons';
import { ItineraryVariant, Hotel } from '../types';

interface BookingModalProps {
  onConfirm: () => void;
  onCancel: () => void;
  itinerary: ItineraryVariant;
  hotel: Hotel | null;
}

const BookingModal: React.FC<BookingModalProps> = ({ onConfirm, onCancel, itinerary, hotel }) => {
    const [status, setStatus] = useState<'idle' | 'processing' | 'confirmed'>('idle');

    const handleConfirm = () => {
        setStatus('processing');
        // Simulate API calls to booking and payment agents
        setTimeout(() => {
            setStatus('confirmed');
            setTimeout(onConfirm, 1500);
        }, 2000);
    }
    
    // Price calculation logic
    const priceMatch = hotel?.priceRangeINR.match(/\d{1,3}(,?\d{3})*/);
    const pricePerNight = priceMatch ? parseInt(priceMatch[0].replace(/,/g, '')) : 0;
    const numNights = itinerary.days.length;
    const hotelTotal = hotel ? pricePerNight * numNights : 0;
    const activitiesTotal = 8000; // Mock price for activities in INR
    const grandTotal = hotelTotal + activitiesTotal;


  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fade-in">
      <Card className="max-w-md w-full">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2 text-center">Confirm Your Booking on EaseMyTrip</h2>
          <p className="text-gray-400 text-center mb-6">This is a simulation. No real payment will be processed.</p>
          
          {status === 'idle' && (
            <>
              <div className="bg-white/5 rounded-lg p-4 mb-6">
                {hotel && (
                    <div className="flex justify-between items-center text-gray-300">
                        <span>{hotel.name} ({numNights} nights)</span>
                        <span className="font-semibold">₹{hotelTotal.toLocaleString('en-IN')}</span>
                    </div>
                )}
                 <div className={`flex justify-between items-center text-gray-300 ${hotel ? 'mt-2' : ''}`}>
                    <span>Tours & Activities</span>
                    <span className="font-semibold">₹{activitiesTotal.toLocaleString('en-IN')}</span>
                </div>
                 <div className="border-t border-gray-700 my-3"></div>
                 <div className="flex justify-between items-center text-white">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-lg font-bold">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 p-3 bg-white/5 rounded-lg mb-6">
                <CreditCardIcon className="w-6 h-6 text-gray-400" />
                <span className="font-mono">**** **** **** 4242</span>
                <span className="ml-auto text-gray-400">12/26</span>
              </div>

              <div className="flex gap-4">
                <Button onClick={onCancel} variant="secondary" className="w-full">
                  Cancel
                </Button>
                <Button onClick={handleConfirm} className="w-full">
                  Confirm & Pay ₹{grandTotal.toLocaleString('en-IN')}
                </Button>
              </div>
            </>
          )}

          {status === 'processing' && (
             <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto"></div>
                <p className="mt-4 text-gray-300">Contacting Booking Agent...</p>
                <p className="text-gray-400 text-sm">Simulating EaseMyTrip Secure Payment Gateway</p>
             </div>
          )}

          {status === 'confirmed' && (
             <div className="text-center py-8">
                <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-green-500">
                    <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <p className="mt-4 text-lg font-semibold text-gray-200">Payment Successful!</p>
             </div>
          )}

        </div>
      </Card>
    </div>
  );
};

export default BookingModal;