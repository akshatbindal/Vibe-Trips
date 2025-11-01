import React from 'react';

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labels?: { min: string; max: string };
  moneyMode?: boolean;
}

const Slider: React.FC<SliderProps> = ({ label, labels, moneyMode = false, ...props }) => {
  return (
    <div>
      {label && <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>}
      {moneyMode ? (
        <div className="flex items-center gap-2">
            <span className="text-purple-400 font-bold text-lg">₹</span>
            <input type="range" className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg accent-purple-500" {...props} />
            <span className="text-purple-400 font-bold text-lg">₹₹₹₹₹</span>
        </div>
      ) : (
        <>
            <input type="range" className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg accent-pink-500" {...props} />
            {labels && (
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>{labels.min}</span>
                <span>{labels.max}</span>
                </div>
            )}
        </>
      )}
    </div>
  );
};

export default Slider;