import React from 'react';
import { Card } from '../components/ui/Card';
import { COURSES, MOCK_ASSIGNMENT } from '../constants';
import { ArrowRight, BookOpen, Users } from 'lucide-react';

interface Props {
  onNext: () => void;
}

export const S1_Setup: React.FC<Props> = ({ onNext }) => {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Grading Session Setup</h1>
        <p className="text-slate-500">Configure your session parameters to begin calibration.</p>
      </div>

      <Card className="mb-6">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Course</label>
            <select className="w-full p-2.5 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-primary focus:border-primary">
              {COURSES.map(c => <option key={c.id}>{c.name}</option>)}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Assignment</label>
            <select className="w-full p-2.5 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-primary focus:border-primary">
              <option>{MOCK_ASSIGNMENT.title}</option>
            </select>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-full">
                <Users size={20} className="text-primary" />
              </div>
              <div>
                <p className="font-medium text-slate-900">12 Pending Submissions</p>
                <p className="text-xs text-slate-500">Estimated time: 45 mins</p>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center space-x-3">
              <div className="bg-purple-100 p-2 rounded-full">
                <BookOpen size={20} className="text-accent" />
              </div>
              <div>
                <p className="font-medium text-slate-900">3 Rubric Criteria</p>
                <p className="text-xs text-slate-500">AI Validation Active</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <button 
          onClick={onNext}
          className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium flex items-center shadow-lg shadow-blue-500/20 transition-all"
        >
          Begin Calibration
          <ArrowRight size={20} className="ml-2" />
        </button>
      </div>
    </div>
  );
};