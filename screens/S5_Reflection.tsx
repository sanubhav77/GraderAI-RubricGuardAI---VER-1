import React from 'react';
import { Card } from '../components/ui/Card';
import { ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';

interface Props {
  onNext: () => void;
  metrics: any;
}

export const S5_Reflection: React.FC<Props> = ({ onNext, metrics }) => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Session Reflection</h1>
        <p className="text-slate-500">Review key insights before finalizing your grades.</p>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <Card className="bg-white border-l-4 border-l-success">
          <div className="flex items-start">
            <CheckCircle className="text-success mr-4 mt-1" />
            <div>
              <h3 className="font-bold text-slate-900 text-lg">High Validity</h3>
              <p className="text-slate-600 mt-1">92% of your grade explanations were fully supported by evidence from student submissions.</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-white border-l-4 border-l-warning">
          <div className="flex items-start">
            <AlertTriangle className="text-warning mr-4 mt-1" />
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Minor Drift Detected</h3>
              <p className="text-slate-600 mt-1">Your grading became slightly stricter (+4%) in the last quarter of the session.</p>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Flagged Decisions for Review" className="mb-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div>
              <p className="font-semibold text-slate-800">Submission #2 (Bob Smith)</p>
              <p className="text-sm text-slate-500">Criterion: Evidence & Analysis</p>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-danger font-medium mr-4">Explanation Unsupported</span>
              <button className="text-primary text-sm font-medium hover:underline">Review</button>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <button 
          onClick={onNext}
          className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-medium flex items-center shadow-lg transition-all"
        >
          Proceed to Finalization
          <ArrowRight size={20} className="ml-2" />
        </button>
      </div>
    </div>
  );
};