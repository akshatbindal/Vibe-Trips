
import React from 'react';

const Node: React.FC<{ cx: number; cy: number; label: string; color: string }> = ({ cx, cy, label, color }) => (
  <g transform={`translate(${cx}, ${cy})`}>
    <circle r="20" className={color} />
    <text textAnchor="middle" y="5" className="fill-white text-xs font-bold">{label}</text>
  </g>
);

const Edge: React.FC<{ x1: number; y1: number; x2: number; y2:number }> = ({ x1, y1, x2, y2 }) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-gray-600" strokeWidth="1"/>
)

const GraphVisualizer: React.FC = () => {
  return (
    <div className="w-full h-full flex items-center justify-center p-4 bg-transparent">
        <svg width="100%" height="100%" viewBox="0 0 300 150">
            <Edge x1={50} y1={75} x2={150} y2={40} />
            <Edge x1={50} y1={75} x2={150} y2={110} />
            <Edge x1={150} y1={40} x2={250} y2={25} />
            <Edge x1={150} y1={40} x2={250} y2={75} />
            <Edge x1={150} y1={110} x2={250} y2={75} />
            <Edge x1={150} y1={110} x2={250} y2={125} />
            
            <Node cx={50} cy={75} label="You" color="fill-purple-600" />
            <Node cx={150} cy={40} label="Foodie" color="fill-pink-600" />
            <Node cx={150} cy={110} label="History" color="fill-pink-600" />

            <Node cx={250} cy={25} label="Markets" color="fill-teal-600" />
            <Node cx={250} cy={75} label="Museums" color="fill-teal-600" />
            <Node cx={250} cy={125} label="Old Town" color="fill-teal-600" />
        </svg>
    </div>
  );
};

export default GraphVisualizer;
