import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Check, Download, FileText, Loader2 } from 'lucide-react';

export const S6_Finalization: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="text-center max-w-lg">
          <div className="mx-auto bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mb-6">
            <Check size={40} className="text-success" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Grades Submitted Successfully</h1>
          <p className="text-slate-600 mb-8">All grades have been synced to the LMS. A consistency report has been archived for your records.</p>
          <button className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium shadow hover:bg-slate-800">
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Finalize Session</h1>
        <p className="text-slate-500">Confirm submission to LMS.</p>
      </div>

      <Card className="mb-8">
        <div className="grid grid-cols-3 divide-x divide-slate-100 text-center py-4">
          <div>
            <p className="text-sm text-slate-500 uppercase tracking-wide mb-1">Session Confidence</p>
            <p className="text-3xl font-bold text-primary">96%</p>
          </div>
          <div>
             <p className="text-sm text-slate-500 uppercase tracking-wide mb-1">Rubric Adherence</p>
            <p className="text-3xl font-bold text-success">High</p>
          </div>
          <div>
             <p className="text-sm text-slate-500 uppercase tracking-wide mb-1">AI Interventions</p>
            <p className="text-3xl font-bold text-slate-700">12</p>
          </div>
        </div>
      </Card>
      
      <div className="space-y-4">
        <button className="w-full flex items-center justify-center px-4 py-3 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium">
          <FileText size={18} className="mr-2" /> Download Consistency Report (PDF)
        </button>
        
        <button 
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full bg-primary hover:bg-blue-600 text-white px-6 py-4 rounded-lg font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center text-lg"
        >
          {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : null}
          {isSubmitting ? 'Syncing to LMS...' : 'Submit Grades'}
        </button>
      </div>
    </div>
  );
};