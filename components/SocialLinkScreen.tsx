import React, { useState } from 'react';
import Button from './shared/Button';
import Card from './shared/Card';
import { InstagramIcon, LinkIcon, UserGroupIcon, XCircleIcon } from './icons';

interface SocialLinkScreenProps {
  onSubmit: (friends: string[]) => void;
}

const SocialLinkScreen: React.FC<SocialLinkScreenProps> = ({ onSubmit }) => {
  const [friendInput, setFriendInput] = useState('');
  const [friends, setFriends] = useState<string[]>(['Alex', 'Sam']);

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (friendInput.trim() && !friends.includes(friendInput.trim())) {
      setFriends([...friends, friendInput.trim()]);
      setFriendInput('');
    }
  };

  const handleRemoveFriend = (friendToRemove: string) => {
    setFriends(friends.filter(friend => friend !== friendToRemove));
  };

  return (
    <div className="max-w-xl mx-auto flex flex-col items-center justify-center min-h-[80vh] text-center">
        <div className="bg-white/10 p-4 rounded-full text-purple-300 mb-6 inline-flex">
            <InstagramIcon className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight">Connect Socials &amp; Friends</h2>
        <p className="text-gray-400 mt-2 mb-6">
            Optionally connect a social profile for deeper personalization and add friends to generate a group itinerary.
        </p>
        <div className="w-full space-y-6">
            <Card className="w-full">
                <div className="p-6">
                    <label htmlFor="social-link" className="sr-only">Social Profile Link</label>
                    <div className="relative">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <LinkIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                        </div>
                        <input
                            type="text"
                            name="social-link"
                            id="social-link"
                            className="block w-full rounded-md border-0 bg-white/5 py-3 pl-10 text-white ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-purple-500 sm:text-sm sm:leading-6 placeholder:text-gray-500"
                            placeholder="instagram.com/yourprofile"
                        />
                    </div>
                </div>
            </Card>

            <Card className="w-full">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <UserGroupIcon className="w-6 h-6 text-gray-400" />
                        <h3 className="text-lg font-semibold text-left">Invite Friends for a Group Trip</h3>
                    </div>
                    <form onSubmit={handleAddFriend} className="flex gap-3">
                        <input
                            type="text"
                            value={friendInput}
                            onChange={(e) => setFriendInput(e.target.value)}
                            className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-purple-500 sm:text-sm placeholder:text-gray-500"
                            placeholder="Enter friend's name or ID"
                        />
                        <Button type="submit">Add</Button>
                    </form>
                    {friends.length > 0 && (
                        <div className="mt-4 space-y-2">
                            {friends.map(friend => (
                                <div key={friend} className="flex items-center justify-between bg-white/5 p-2 rounded-md">
                                    <span className="text-white">{friend}</span>
                                    <button onClick={() => handleRemoveFriend(friend)} className="text-gray-500 hover:text-red-400">
                                        <XCircleIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </Card>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button onClick={() => onSubmit([])} variant="secondary">
                Skip for Now
            </Button>
            <Button onClick={() => onSubmit(friends)}>
                Continue
            </Button>
        </div>
    </div>
  );
};

export default SocialLinkScreen;
