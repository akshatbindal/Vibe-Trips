import React, { useState, useEffect } from 'react';

interface GraphAnimationScreenProps {
    onComplete: () => void;
    friends: string[];
}

const BASE_NODES = {
    you: { cx: 50, cy: 50, label: 'You', color: 'fill-purple-600' },
    taste1: { cx: 30, cy: 25, label: 'Foodie', color: 'fill-pink-600' },
    taste2: { cx: 70, cy: 25, label: 'History', color: 'fill-pink-600' },
    taste3: { cx: 30, cy: 75, label: 'Relaxed', color: 'fill-pink-600' },
    social1: { cx: 10, cy: 5, label: '#eats', color: 'fill-teal-500' },
    social2: { cx: 90, cy: 5, label: 'Paris', color: 'fill-teal-500' },
    social3: { cx: 90, cy: 95, label: '#museums', color: 'fill-teal-500' },
};

const Node: React.FC<{ cx: number; cy: number; label: string; color: string; delay: number }> = ({ cx, cy, label, color, delay }) => (
    <g transform={`translate(${cx}%, ${cy}%)`} className="animate-scale-in" style={{ animationDelay: `${delay}ms`}}>
      <circle r="30" className={`${color} opacity-80`} />
      <text textAnchor="middle" y="5" className="fill-white text-xs font-bold pointer-events-none">{label}</text>
    </g>
);
  
const Edge: React.FC<{ x1: number; y1: number; x2: number; y2:number; delay: number }> = ({ x1, y1, x2, y2, delay }) => (
    <line x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`} className="stroke-gray-600/70 animate-draw-line" strokeWidth="1" style={{ animationDelay: `${delay}ms`}}/>
)

const GraphAnimationScreen: React.FC<GraphAnimationScreenProps> = ({ onComplete, friends }) => {
    const [statusText, setStatusText] = useState('Building preference graph...');
    const [showTastes, setShowTastes] = useState(false);
    const [showSocials, setShowSocials] = useState(false);
    const [showFriends, setShowFriends] = useState(false);

    const friendNodes = friends.map((name, index) => {
        const numFriends = friends.length;
        const centerX = BASE_NODES.you.cx;
        const centerY = BASE_NODES.you.cy;
        const radiusX = 40;
        const radiusY = 45; 

        let angle;
        // Position a single friend directly below the user node
        if (numFriends === 1) {
            angle = Math.PI / 2;
        } else {
            // Distribute multiple friends along a 90-degree arc at the bottom
            const totalArc = Math.PI / 2; // 90 degrees
            const startAngle = Math.PI / 4; // Starts at 45 degrees
            angle = startAngle + (index / (numFriends - 1)) * totalArc;
        }
        
        const cx = centerX + radiusX * Math.cos(angle);
        const cy = centerY + radiusY * Math.sin(angle);

        return {
            cx,
            cy,
            label: name.substring(0, 8), // Shorten long names to fit in the node
            color: 'fill-blue-600',
        };
    });

    const baseEdges = [
        { from: BASE_NODES.you, to: BASE_NODES.taste1 },
        { from: BASE_NODES.you, to: BASE_NODES.taste2 },
        { from: BASE_NODES.you, to: BASE_NODES.taste3 },
        { from: BASE_NODES.taste1, to: BASE_NODES.social1 },
        { from: BASE_NODES.taste2, to: BASE_NODES.social2 },
        { from: BASE_NODES.taste2, to: BASE_NODES.social3 },
    ];
    
    const friendEdges = friendNodes.map(friendNode => ({
        from: BASE_NODES.you,
        to: friendNode
    }));

    useEffect(() => {
        const hasFriends = friends.length > 0;
        const totalDuration = hasFriends ? 6000 : 5000;
        
        const sequence = [
            { delay: 500, action: () => setStatusText('Analyzing taste profile...') },
            { delay: 800, action: () => setShowTastes(true) },
            { delay: 2000, action: () => setStatusText('Incorporating social signals (Simulated)...') },
            { delay: 2300, action: () => setShowSocials(true) },
        ];
        
        if(hasFriends) {
            sequence.push(
                { delay: 3500, action: () => setStatusText('Merging friend graphs...') },
                { delay: 3800, action: () => setShowFriends(true) }
            );
        }

        const timers = sequence.map(item => setTimeout(item.action, item.delay));
        const completionTimer = setTimeout(onComplete, totalDuration);
        
        return () => {
            timers.forEach(clearTimeout);
            clearTimeout(completionTimer);
        }
    }, [onComplete, friends]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center animate-fade-in">
            <div className="w-full max-w-lg aspect-square p-4">
                <svg width="100%" height="100%" viewBox="0 0 100 100">
                    {/* Edges */}
                    {showTastes && baseEdges.slice(0,3).map((edge, i) => <Edge key={`edge-t-${i}`} x1={edge.from.cx} y1={edge.from.cy} x2={edge.to.cx} y2={edge.to.cy} delay={1000 + i * 100} />)}
                    {showSocials && baseEdges.slice(3,6).map((edge, i) => <Edge key={`edge-s-${i}`} x1={edge.from.cx} y1={edge.from.cy} x2={edge.to.cx} y2={edge.to.cy} delay={2500 + i * 100} />)}
                    {showFriends && friendEdges.map((edge, i) => <Edge key={`edge-f-${i}`} x1={edge.from.cx} y1={edge.from.cy} x2={edge.to.cx} y2={edge.to.cy} delay={4000 + i * 100} />)}

                    {/* Nodes */}
                    <Node {...BASE_NODES.you} delay={500}/>

                    {showTastes && <>
                      <Node {...BASE_NODES.taste1} delay={800} />
                      <Node {...BASE_NODES.taste2} delay={900} />
                      <Node {...BASE_NODES.taste3} delay={1000} />
                    </>}

                     {showSocials && <>
                      <Node {...BASE_NODES.social1} delay={2300} />
                      <Node {...BASE_NODES.social2} delay={2400} />
                      <Node {...BASE_NODES.social3} delay={2500} />
                    </>}

                    {showFriends && friendNodes.map((node, i) => (
                        <Node {...node} delay={3800 + i * 100} key={`friend-node-${i}`} />
                    ))}
                </svg>
            </div>
             <h2 className="text-2xl font-bold mt-4 tracking-tight">{statusText}</h2>
        </div>
    );
};

export default GraphAnimationScreen;