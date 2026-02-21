import React from 'react';
import { AnalyticsMetrics } from '../types';
import { Card } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ArrowLeft } from 'lucide-react';

interface Props {
  metrics: AnalyticsMetrics;
  onBack: () => void;
  grades: any[]; // History of grades
}

export const S4_LiveAnalytics: React.FC<Props> = ({ metrics, onBack, grades }) => {
  // Transform data for charts
  const driftData = grades.map((g, i) => ({
    name: `Sub ${i + 1}`,
    score: Object.values(g.scores).reduce((a: any, b: any) => a + b, 0) as number,
  }));

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="mr-4 p-2 hover:bg-slate-200 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Live Grading Analytics</h1>
          <p className="text-slate-500">Real-time oversight of your grading session.</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-8">
        <Card className="bg-white">
          <h4 className="text-sm font-medium text-slate-500">Total Graded</h4>
          <p className="text-3xl font-bold text-slate-900 mt-2">{metrics.totalGraded}</p>
        </Card>
        <Card className="bg-white">
          <h4 className="text-sm font-medium text-slate-500">Avg Validity</h4>
          <p className="text-3xl font-bold text-success mt-2">{Math.round(metrics.validityRate)}%</p>
        </Card>
         <Card className="bg-white">
          <h4 className="text-sm font-medium text-slate-500">Drift Baseline</h4>
          <p className={`text-3xl font-bold mt-2 ${Math.abs(metrics.scoreDrift) > 3 ? 'text-danger' : 'text-primary'}`}>
             {metrics.scoreDrift > 0 ? '+' : ''}{metrics.scoreDrift}%
          </p>
        </Card>
        <Card className="bg-white">
          <h4 className="text-sm font-medium text-slate-500">Unsupported Explanations</h4>
          <p className="text-3xl font-bold text-warning mt-2">{metrics.unsupportedCount}</p>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <Card title="Score Trend vs Calibration" className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={driftData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card title="High Risk Grading Decisions">
           {metrics.unsupportedCount === 0 ? (
             <div className="flex items-center justify-center h-full text-slate-400">
               No high risk decisions detected. Good job!
             </div>
           ) : (
             <div className="overflow-y-auto max-h-60">
               <table className="w-full text-sm text-left">
                 <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                   <tr>
                     <th className="px-4 py-3">Submission</th>
                     <th className="px-4 py-3">Criterion</th>
                     <th className="px-4 py-3">Issue</th>
                   </tr>
                 </thead>
                 <tbody>
                    {/* Mock data for visualization since actual mapping requires more props */}
                    <tr className="border-b border-slate-100">
                      <td className="px-4 py-3 font-medium">Bob Smith</td>
                      <td className="px-4 py-3">Analysis</td>
                      <td className="px-4 py-3 text-danger">Unsupported Logic</td>
                    </tr>
                 </tbody>
               </table>
             </div>
           )}
        </Card>
      </div>
    </div>
  );
};