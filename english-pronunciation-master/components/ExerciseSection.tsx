
import React, { useState } from 'react';
import { Question } from '../types';

interface ExerciseSectionProps {
  questions: Question[];
  title: string;
}

const ExerciseSection: React.FC<ExerciseSectionProps> = ({ questions, title }) => {
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const handleSelect = (questionId: number, optionIdx: number) => {
    if (submitted) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.answer) {
        correctCount++;
      }
    });
    const calculatedScore = (10 * correctCount) / questions.length;
    setScore(Number(calculatedScore.toFixed(2)));
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setUserAnswers({});
    setSubmitted(false);
    setScore(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-20">
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-md border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          <p className="text-sm text-slate-500">
            {Object.keys(userAnswers).length} / {questions.length} questions answered
          </p>
        </div>
        <div className="flex gap-2">
          {submitted ? (
            <button
              onClick={handleReset}
              className="bg-slate-800 text-white px-6 py-2 rounded-lg font-semibold hover:bg-slate-700 transition-colors"
            >
              Restart
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(userAnswers).length < questions.length * 0.1}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-500 transition-colors disabled:opacity-50"
            >
              Submit Test
            </button>
          )}
        </div>
      </div>

      {submitted && (
        <div className={`p-8 rounded-2xl text-center shadow-lg border-2 ${score! >= 5 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
          <h3 className="text-3xl font-bold mb-2">Your Score</h3>
          <div className="text-6xl font-black mb-4">
             {score} <span className="text-2xl font-normal opacity-60">/ 10</span>
          </div>
          <p className="text-slate-600">
            Correct answers: {questions.filter(q => userAnswers[q.id] === q.answer).length} / {questions.length}
          </p>
        </div>
      )}

      <div className="grid gap-6">
        {questions.map((q, idx) => {
          const isCorrect = submitted && userAnswers[q.id] === q.answer;
          const isWrong = submitted && userAnswers[q.id] !== undefined && userAnswers[q.id] !== q.answer;

          return (
            <div key={q.id} className={`p-6 rounded-xl border-2 transition-all ${
              submitted ? (isCorrect ? 'border-green-200 bg-green-50/30' : 'border-red-100 bg-red-50/20') : 'bg-white border-slate-100 hover:border-blue-100'
            }`}>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-slate-800 text-white text-xs font-bold px-2 py-1 rounded">Question {q.id}</span>
                {submitted && (
                  isCorrect ? (
                    <span className="text-green-600 flex items-center font-bold text-sm">
                      <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      Correct
                    </span>
                  ) : (
                    <span className="text-red-500 flex items-center font-bold text-sm">
                      <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                      Incorrect
                    </span>
                  )
                )}
              </div>
              <p className="text-slate-800 font-medium mb-4">
                Mark the letter A, B, C, or D to indicate the word whose underlined part differs from the other three in pronunciation.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {q.options.map((opt, oIdx) => {
                  const letter = ['A', 'B', 'C', 'D'][oIdx];
                  const isSelected = userAnswers[q.id] === oIdx;
                  const isAnswerKey = submitted && q.answer === oIdx && isWrong; // Optional: only show if requirement allowed

                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelect(q.id, oIdx)}
                      disabled={submitted}
                      className={`
                        relative group flex items-center p-3 rounded-lg border-2 text-left transition-all
                        ${isSelected ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-100 hover:border-slate-300 text-slate-600'}
                        ${submitted && isSelected && isWrong ? 'border-red-400 bg-red-50 text-red-700' : ''}
                        ${submitted && isSelected && isCorrect ? 'border-green-500 bg-green-50 text-green-700' : ''}
                      `}
                    >
                      <span className={`w-8 h-8 flex items-center justify-center rounded-md mr-3 font-bold shrink-0 ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                      } ${submitted && isSelected && isWrong ? 'bg-red-500' : ''} ${submitted && isSelected && isCorrect ? 'bg-green-600' : ''}`}>
                        {letter}
                      </span>
                      <span className="font-semibold">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="fixed bottom-6 right-6">
           <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
           >
             Finish and See Results
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
           </button>
        </div>
      )}
    </div>
  );
};

export default ExerciseSection;
