import React, { useState } from 'react';
import { Question, VibeProfile } from '../types';
import { QUESTIONS } from '../constants';
import Button from './shared/Button';
import Card from './shared/Card';
import Slider from './shared/Slider';

interface QuestionnaireProps {
  onComplete: (profile: VibeProfile) => void;
  error?: string | null;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ onComplete, error }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<VibeProfile>({
    mustHaves: [],
    activityIntensity: 5,
    foodRisk: 5,
    freeAfternoon: null,
  });

  const currentQuestion = QUESTIONS[step];

  const handleAnswer = (questionId: string, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(answers);
    }
  };
  
  const handleMultiSelect = (option: string) => {
    const currentSelection = answers[currentQuestion.id] || [];
    const maxSelections = currentQuestion.maxSelections || 1;
    let newSelection;

    if (currentSelection.includes(option)) {
      newSelection = currentSelection.filter((item: string) => item !== option);
    } else {
      if(currentSelection.length < maxSelections) {
        newSelection = [...currentSelection, option];
      } else {
        newSelection = [...currentSelection.slice(1), option];
      }
    }
    handleAnswer(currentQuestion.id, newSelection);
  };

  const renderQuestion = (question: Question) => {
    switch (question.type) {
      case 'multi-select':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {question.options?.map(option => {
              const isSelected = (answers[question.id] || []).includes(option);
              return (
                <button
                  key={option}
                  onClick={() => handleMultiSelect(option)}
                  className={`p-4 rounded-lg text-center font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-purple-600 text-white ring-2 ring-purple-400 scale-105'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        );
      case 'multiple-choice':
        return (
          <div className="flex flex-col space-y-3">
            {question.options?.map(option => (
              <button
                key={option}
                onClick={() => handleAnswer(question.id, option)}
                className={`p-4 rounded-lg text-left font-semibold transition-all duration-200 ${
                  answers[question.id] === option
                    ? 'bg-purple-600 text-white ring-2 ring-purple-400'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        );
      case 'slider':
        return (
          <Slider
            min={question.min || 0}
            max={question.max || 10}
            value={answers[question.id] || 5}
            onChange={e => handleAnswer(question.id, parseInt(e.target.value))}
            labels={question.labels}
          />
        );
      default:
        return null;
    }
  };

  const isNextDisabled = !answers[currentQuestion.id] || (Array.isArray(answers[currentQuestion.id]) && answers[currentQuestion.id].length === 0);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold tracking-tight">Create Your Vibe Profile</h2>
        <p className="text-gray-400 mt-2">Step {step + 1} of {QUESTIONS.length}</p>
      </div>
      <Card>
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-6 text-center">{currentQuestion.text}</h3>
          {renderQuestion(currentQuestion)}
        </div>
      </Card>
      {error && (
        <div className="mt-4 text-center text-red-400 bg-red-900/50 p-3 rounded-lg">
            {error}
        </div>
      )}
      <div className="mt-8 flex justify-center">
        <Button onClick={handleNext} disabled={isNextDisabled}>
          {step === QUESTIONS.length - 1 ? 'Choose Destination' : 'Next Question'}
        </Button>
      </div>
    </div>
  );
};

export default Questionnaire;