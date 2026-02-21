import React, { useEffect, useState, useCallback } from 'react';
import { RubricCriterion } from '../types';
import { validateGradeExplanation } from '../services/geminiService';
import { AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';

interface RubricItemProps {
  criterion: RubricCriterion;
  submissionText: string;
  score: number;
  explanation: string;
  onUpdate: (score: number, explanation: string, validity: any, feedback: string) => void;
}

export const RubricItem: React.FC<RubricItemProps> = ({
  criterion,
  submissionText,
  score,
  explanation,
  onUpdate
}) => {
  const [localScore, setLocalScore] = useState<number | ''>(score || '');
  const [localExplanation, setLocalExplanation] = useState(explanation || '');
  const [validity, setValidity] = useState<'supported' | 'partial' | 'unsupported' | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [isValidating, setIsValidating] = useState(false);

  // Debounce validation
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (typeof localScore === 'number' && localExplanation.length > 5) {
        setIsValidating(true);
        const result = await validateGradeExplanation(criterion, submissionText, localScore, localExplanation);
        setValidity(result.validity);
        setFeedback(result.feedback);
        onUpdate(localScore, localExplanation, result.validity, result.feedback);
        setIsValidating(false);
      } else {
        // Just update values if not ready to validate
        onUpdate(Number(localScore), localExplanation, validity, feedback);
      }
    }, 800);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localScore, localExplanation]);

  return (
    <div className="mb-6 p-4 border border-slate-200 rounded-lg bg-slate-50">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-medium text-slate-900">{criterion.label}</h4>
          <p className="text-sm text-slate-500 mb-2">{criterion.description}</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-slate-400">MAX {criterion.maxScore}</span>
          <input
            type="number"
            min="0"
            max={criterion.maxScore}
            value={localScore}
            onChange={(e) => setLocalScore(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-16 p-1 text-center border border-slate-300 rounded focus:ring-2 focus:ring-primary focus:border-primary font-mono bg-white text-slate-900"
            placeholder="-"
          />
        </div>
      </div>

      <div className="relative">
        <textarea
          value={localExplanation}
          onChange={(e) => setLocalExplanation(e.target.value)}
          placeholder="Justify your score (required)..."
          className="w-full p-3 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary min-h-[80px] bg-white text-slate-900"
        />
        
        {/* Validation Badge */}
        {(validity || isValidating) && (
          <div className="absolute bottom-3 right-3 flex items-center bg-white shadow-sm border rounded-full px-2 py-1">
            {isValidating ? (
              <span className="text-xs text-slate-500 animate-pulse">Checking...</span>
            ) : (
              <>
                {validity === 'supported' && <CheckCircle size={14} className="text-success mr-1" />}
                {validity === 'partial' && <HelpCircle size={14} className="text-warning mr-1" />}
                {validity === 'unsupported' && <AlertCircle size={14} className="text-danger mr-1" />}
                <span className={`text-xs font-medium ${
                  validity === 'supported' ? 'text-success' : 
                  validity === 'partial' ? 'text-warning' : 'text-danger'
                }`}>
                  {validity === 'supported' ? 'Valid' : validity === 'partial' ? 'Partial' : 'Weak'}
                </span>
              </>
            )}
          </div>
        )}
      </div>
      
      {feedback && !isValidating && validity !== 'supported' && (
        <div className="mt-2 text-xs text-slate-600 bg-slate-100 p-2 rounded flex items-start">
          <span className="font-semibold mr-1">AI:</span> {feedback}
        </div>
      )}
    </div>
  );
};