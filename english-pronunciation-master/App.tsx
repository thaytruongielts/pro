
import React, { useState } from 'react';
import { AppTab } from './types';
import TheorySection from './components/TheorySection';
import ExerciseSection from './components/ExerciseSection';
import { EXERCISE_1_1_QUESTIONS, EXERCISE_1_2_QUESTIONS, EXERCISE_1_3_QUESTIONS } from './data';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.THEORY);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.THEORY:
        return <TheorySection />;
      case AppTab.EXERCISE_1_1:
        return <ExerciseSection title="Exercise 1.1" questions={EXERCISE_1_1_QUESTIONS} />;
      case AppTab.EXERCISE_1_2:
        return <ExerciseSection title="Exercise 1.2" questions={EXERCISE_1_2_QUESTIONS} />;
      case AppTab.EXERCISE_1_3:
        return <ExerciseSection title="Exercise 1.3" questions={EXERCISE_1_3_QUESTIONS} />;
      default:
        return <TheorySection />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-slate-900 text-white shadow-lg z-30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-white italic">P</div>
            <h1 className="text-xl font-bold tracking-tight hidden sm:block">PronounceMaster</h1>
          </div>
          <nav className="flex space-x-1 sm:space-x-4">
            <button
              onClick={() => setActiveTab(AppTab.THEORY)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${activeTab === AppTab.THEORY ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`}
            >
              Theory
            </button>
            <div className="w-px h-6 bg-slate-700 hidden sm:block self-center" />
            <button
              onClick={() => setActiveTab(AppTab.EXERCISE_1_1)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${activeTab === AppTab.EXERCISE_1_1 ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`}
            >
              Ex 1.1
            </button>
            <button
              onClick={() => setActiveTab(AppTab.EXERCISE_1_2)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${activeTab === AppTab.EXERCISE_1_2 ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`}
            >
              Ex 1.2
            </button>
            <button
              onClick={() => setActiveTab(AppTab.EXERCISE_1_3)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${activeTab === AppTab.EXERCISE_1_3 ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`}
            >
              Ex 1.3
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        <div className="mb-8">
          {activeTab === AppTab.THEORY ? (
            <div className="text-center mb-10">
              <h2 className="text-4xl font-extrabold text-slate-800 mb-2">Học Phát Âm Tiếng Anh</h2>
              <p className="text-slate-500 text-lg">Hệ thống âm cơ bản và quy tắc -s/-es, -ed</p>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-slate-500 mb-4">
              <button onClick={() => setActiveTab(AppTab.THEORY)} className="hover:text-blue-600 transition-colors">Home</button>
              <span>/</span>
              <span className="font-semibold text-slate-800">Practice</span>
            </div>
          )}
          
          {renderContent()}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© 2024 PronounceMaster App • English Learning Platform</p>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}} />
    </div>
  );
};

export default App;
