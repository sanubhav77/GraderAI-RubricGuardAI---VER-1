import React from 'react';
import { Submission, RubricCriterion } from '../types';
import { RubricItem } from '../components/RubricItem';
import { Card } from '../components/ui/Card';
import { CheckCircle2 } from 'lucide-react';

interface Props {
  submission: Submission;
  rubric: RubricCriterion[];
  currentGrade: any;
  onUpdateGrade: (critId: string, score: number, expl: string, val: string, feed: string) => void;
  onNext: () => void;
  calibrationProgress: number;
}

export const S2_Calibration: React.FC<Props> = ({ 
  submission, rubric, currentGrade, onUpdateGrade, onNext, calibrationProgress 
}) => {
  const isComplete = rubric.every(r => 
    currentGrade.scores[r.id] !== undefined && 
    currentGrade.explanations[r.id]?.length > 5
  );

  return (
    <div className="grid grid-cols-12 gap-6 h-[calc(100vh-80px)]">
      {/* Left: Submission */}
      <div className="col-span-7 overflow-y-auto pr-2">
        <div className="bg-white p-8 rounded-lg shadow-sm min-h-full border border-slate-200">
          <div className="mb-6 pb-4 border-b border-slate-100">
            <h2 className="text-xl font-serif font-bold text-slate-900 mb-1">{submission.studentName}</h2>
            <span className="inline-block px-2 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full">
              Calibration {calibrationProgress}/3
            </span>
          </div>
          <div className="prose prose-slate max-w-none font-serif leading-loose text-slate-800">
            {submission.content.split('\n').map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </div>

      {/* Right: Grading */}
      <div className="col-span-5 flex flex-col h-full">
        <Card title="Calibration Rubric" className="flex-1 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-1">
             <div className="bg-amber-50 border border-amber-200 p-3 rounded-md mb-4 text-sm text-amber-800">
               <p className="font-semibold">Calibration Phase</p>
               Grade these first 3 submissions carefully. AI is analyzing your grading style to establish a baseline.
             </div>

             {rubric.map(crit => (
               <RubricItem 
                 key={`${submission.id}-${crit.id}`} // Unique key forces re-render on submission change
                 criterion={crit}
                 submissionText={submission.content}
                 score={currentGrade.scores[crit.id]}
                 explanation={currentGrade.explanations[crit.id]}
                 onUpdate={(s, e, v, f) => onUpdateGrade(crit.id, s, e, v, f)}
               />
             ))}
          </div>
          
          <div className="pt-4 border-t border-slate-100 mt-2">
             <button
               disabled={!isComplete}
               onClick={onNext}
               className={`w-full py-3 rounded-lg font-medium flex items-center justify-center transition-all transform active:scale-[0.98] ${
                 isComplete 
                 ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg' 
                 : 'bg-slate-200 text-slate-400 cursor-not-allowed'
               }`}
             >
               {isComplete ? (
                  <>Next Submission <CheckCircle2 size={18} className="ml-2" /></>
               ) : (
                  'Complete All Fields to Continue'
               )}
             </button>
          </div>
        </Card>
      </div>
    </div>
  );
};