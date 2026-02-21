import React from 'react';
import { Submission, RubricCriterion, AnalyticsMetrics } from '../types';
import { RubricItem } from '../components/RubricItem';
import { Card } from '../components/ui/Card';
import { BarChart2, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface Props {
  submission: Submission;
  rubric: RubricCriterion[];
  currentGrade: any;
  onUpdateGrade: (critId: string, score: number, expl: string, val: string, feed: string) => void;
  onNext: () => void;
  metrics: AnalyticsMetrics;
  onViewAnalytics: () => void;
}

export const S3_ActiveGrading: React.FC<Props> = ({ 
  submission, rubric, currentGrade, onUpdateGrade, onNext, metrics, onViewAnalytics 
}) => {
  const isComplete = rubric.every(r => 
    currentGrade.scores[r.id] !== undefined && 
    currentGrade.explanations[r.id]?.length > 5
  );

  return (
    <div className="grid grid-cols-12 gap-6 h-[calc(100vh-80px)]">
      {/* Column 1: Submission (5 cols) */}
      <div className="col-span-5 overflow-y-auto">
        <div className="bg-white p-8 rounded-lg shadow-sm min-h-full border border-slate-200">
          <div className="mb-6 pb-4 border-b border-slate-100">
            <h2 className="text-xl font-serif font-bold text-slate-900 mb-1">{submission.studentName}</h2>
            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
              Active Grading
            </span>
          </div>
          <div className="prose prose-slate max-w-none font-serif leading-loose text-slate-800">
            {submission.content.split('\n').map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </div>

      {/* Column 2: Grading (5 cols) */}
      <div className="col-span-5 flex flex-col h-full">
        <Card title="Rubric & Assessment" className="flex-1 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-1 pr-2">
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
                 ? 'bg-primary text-white hover:bg-blue-600 shadow-md shadow-blue-200' 
                 : 'bg-slate-200 text-slate-400 cursor-not-allowed'
               }`}
             >
               Save & Continue <ArrowRight size={18} className="ml-2" />
             </button>
          </div>
        </Card>
      </div>

      {/* Column 3: Mini Analytics (2 cols) */}
      <div className="col-span-2 flex flex-col space-y-4">
        <Card className="bg-slate-50 border-slate-200">
          <div className="mb-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Session Drift</h4>
            <div className={`text-2xl font-bold ${Math.abs(metrics.scoreDrift) > 3 ? 'text-danger' : 'text-slate-900'}`}>
              {metrics.scoreDrift > 0 ? '+' : ''}{metrics.scoreDrift}%
            </div>
            {Math.abs(metrics.scoreDrift) > 3 && (
              <p className="text-xs text-danger flex items-center mt-1">
                <AlertTriangle size={12} className="mr-1" /> Significant deviation
              </p>
            )}
          </div>
          
          <div className="mb-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">AI Validity</h4>
            <div className="text-2xl font-bold text-success">
              {Math.round(metrics.validityRate)}%
            </div>
             <p className="text-xs text-slate-400 mt-1">of explanations supported</p>
          </div>
        </Card>

        <button 
          onClick={onViewAnalytics}
          className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 py-2 rounded-lg text-sm font-medium flex items-center justify-center transition-colors hover:shadow-sm"
        >
          <BarChart2 size={16} className="mr-2" /> Full Analytics
        </button>
      </div>
    </div>
  );
};