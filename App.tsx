import React, { useState, useMemo } from 'react';
import { AppScreen, Grade, AnalyticsMetrics } from './types';
import { MOCK_ASSIGNMENT, MOCK_SUBMISSIONS } from './constants';
import { S1_Setup } from './screens/S1_Setup';
import { S2_Calibration } from './screens/S2_Calibration';
import { S3_ActiveGrading } from './screens/S3_ActiveGrading';
import { S4_LiveAnalytics } from './screens/S4_LiveAnalytics';
import { S5_Reflection } from './screens/S5_Reflection';
import { S6_Finalization } from './screens/S6_Finalization';
import { BookOpen, HelpCircle, LogOut } from 'lucide-react';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.Setup);
  const [currentSubmissionIdx, setCurrentSubmissionIdx] = useState(0);
  
  // Initialize grades structure
  const [grades, setGrades] = useState<Record<string, Grade>>(() => {
    const initGrades: Record<string, Grade> = {};
    MOCK_SUBMISSIONS.forEach(sub => {
      initGrades[sub.id] = { submissionId: sub.id, scores: {}, explanations: {}, validity: {}, feedback: {} };
    });
    return initGrades;
  });

  const currentSubmission = MOCK_SUBMISSIONS[currentSubmissionIdx];
  const currentGrade = grades[currentSubmission?.id] || { scores: {}, explanations: {}, validity: {}, feedback: {} };

  const handleUpdateGrade = (critId: string, score: number, expl: string, val: string, feed: string) => {
    setGrades(prev => ({
      ...prev,
      [currentSubmission.id]: {
        ...prev[currentSubmission.id],
        scores: { ...prev[currentSubmission.id].scores, [critId]: score },
        explanations: { ...prev[currentSubmission.id].explanations, [critId]: expl },
        validity: { ...prev[currentSubmission.id].validity, [critId]: val as any },
        feedback: { ...prev[currentSubmission.id].feedback, [critId]: feed },
      }
    }));
  };

  const calculateMetrics = useMemo((): AnalyticsMetrics => {
    let totalExplanations = 0;
    let supportedExplanations = 0;
    let unsupportedCount = 0;
    let totalScore = 0;
    let gradedCount = 0;

    (Object.values(grades) as Grade[]).forEach(g => {
      const scores = Object.values(g.scores);
      if (scores.length > 0) {
        totalScore += scores.reduce((a, b) => a + b, 0);
        gradedCount++;
        
        Object.values(g.validity).forEach(v => {
          totalExplanations++;
          if (v === 'supported') supportedExplanations++;
          if (v === 'unsupported') unsupportedCount++;
        });
      }
    });

    // Mock baseline for drift calculation
    const baselineAvg = 25; // out of 30
    const currentAvg = gradedCount > 0 ? totalScore / gradedCount : baselineAvg;
    const scoreDrift = gradedCount > 0 ? Math.round(((currentAvg - baselineAvg) / baselineAvg) * 100) : 0;

    return {
      validityRate: totalExplanations > 0 ? (supportedExplanations / totalExplanations) * 100 : 100,
      scoreDrift,
      unsupportedCount,
      totalGraded: gradedCount
    };
  }, [grades]);

  const nextSubmission = () => {
    if (currentSubmissionIdx < MOCK_SUBMISSIONS.length - 1) {
      setCurrentSubmissionIdx(prev => prev + 1);
      // Transition logic
      if (screen === AppScreen.Calibration && currentSubmissionIdx === 2) {
        setScreen(AppScreen.ActiveGrading);
      }
    } else {
      setScreen(AppScreen.Reflection);
    }
  };

  const renderScreen = () => {
    switch (screen) {
      case AppScreen.Setup:
        return <S1_Setup onNext={() => setScreen(AppScreen.Calibration)} />;
      case AppScreen.Calibration:
        return (
          <S2_Calibration 
            submission={currentSubmission}
            rubric={MOCK_ASSIGNMENT.rubric}
            currentGrade={currentGrade}
            onUpdateGrade={handleUpdateGrade}
            onNext={nextSubmission}
            calibrationProgress={currentSubmissionIdx + 1}
          />
        );
      case AppScreen.ActiveGrading:
        return (
          <S3_ActiveGrading 
            submission={currentSubmission}
            rubric={MOCK_ASSIGNMENT.rubric}
            currentGrade={currentGrade}
            onUpdateGrade={handleUpdateGrade}
            onNext={nextSubmission}
            metrics={calculateMetrics}
            onViewAnalytics={() => setScreen(AppScreen.LiveAnalytics)}
          />
        );
      case AppScreen.LiveAnalytics:
        return (
          <S4_LiveAnalytics 
            metrics={calculateMetrics} 
            onBack={() => setScreen(AppScreen.ActiveGrading)}
            grades={(Object.values(grades) as Grade[]).filter(g => Object.keys(g.scores).length > 0)}
          />
        );
      case AppScreen.Reflection:
        return <S5_Reflection metrics={calculateMetrics} onNext={() => setScreen(AppScreen.Finalization)} />;
      case AppScreen.Finalization:
        return <S6_Finalization />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center space-x-3">
          <div className="bg-primary p-2 rounded-lg">
            <BookOpen size={20} className="text-white" />
          </div>
          <div>
             <h1 className="font-bold text-lg leading-tight">GraderAI</h1>
             <p className="text-xs text-slate-500">Analysis of "The Yellow Wallpaper"</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 text-sm font-medium text-slate-600">
          <span className="hidden md:inline-block">ENG 202</span>
          <div className="h-4 w-px bg-slate-300"></div>
          <button className="hover:text-primary transition-colors flex items-center">
            <HelpCircle size={18} className="mr-1" /> Help
          </button>
        </div>
      </header>

      {/* Main Content with Transition */}
      <main className="flex-1 overflow-hidden relative">
        <div key={`${screen}-${currentSubmissionIdx}`} className="animate-fade-in h-full">
          {renderScreen()}
        </div>
      </main>
    </div>
  );
}