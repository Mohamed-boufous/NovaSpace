import React, { useState } from "react";
import QUESTIONS from "./questions";
import type { Question } from "./questions";
import StarryBackground from "./components/StarryBackground";
import './chatbot.css';
import './chatbot.tsx';
const AiSummerizer: React.FC = () => {
  if (!Array.isArray(QUESTIONS) || QUESTIONS.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <StarryBackground />
        <div className="relative z-10 p-8 rounded-xl bg-black/80 border border-blue-900 text-white shadow-2xl">
          ⚠️ Données indisponibles : vérifie <code>src/questions.ts</code> (export default)
          et l’import <code>import QUESTIONS from "./questions"</code>.
        </div>
      </div>
    );
  }

  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [showCongrats, setShowCongrats] = useState(false);
  const [score, setScore] = useState(0);

  const question: Question = QUESTIONS[index];
  const total = QUESTIONS.length;

  const correctOption = question.options.find((o) => o.correct);
  const isCorrect =
    selected ? question.options.find((o) => o.id === selected)?.correct === true : false;

  function handleSelect(id: string) {
    if (answered) return;
    setSelected(id);
    setAnswered(true);
    if (question.options.find((o) => o.id === id)?.correct) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (index + 1 < total) {
      setIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setShowCongrats(true);
      setTimeout(() => (window.location.href = "/"), 3000);
    }
  }

  if (showCongrats) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <StarryBackground />
        <div className="relative z-10 p-8 rounded-xl bg-black/80 border border-blue-900 text-white shadow-2xl text-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2">
            🎉 Bravo !
          </h1>
          <p className="text-blue-200 mb-2">
            Vous avez terminé le quiz.
          </p>
          <div className="text-xl font-bold text-white mb-2">
            Score : <span className="text-green-400">{score}</span> / {total}
          </div>
          <div className="text-sm text-gray-400">Redirection…</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <StarryBackground />
      <div className="relative z-10 max-w-2xl w-full p-8 rounded-2xl bg-black/80 border border-blue-900 shadow-2xl">
        {/* En-tête */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Space Explorer Quiz
          </h1>
          <span className="text-blue-200 text-sm">
            Question {index + 1} / {total}
          </span>
        </div>

        {/* Score */}
        <div className="mb-4 text-right text-white font-semibold">
          Score : <span className="text-green-400">{score}</span> / {total}
        </div>

        {/* Question */}
        <div className="text-lg font-semibold text-white mb-6">
          {question.prompt}
        </div>

        {/* Options */}
        <div className="grid gap-4 mb-6">
          {question.options.map((o) => (
            <button
              key={o.id}
              disabled={answered}
              onClick={() => handleSelect(o.id)}
              className={`transition-all px-5 py-3 rounded-xl border-2
                ${
                  selected === o.id
                    ? isCorrect && answered
                      ? "bg-gradient-to-r from-blue-500 to-green-400 border-green-400 text-white shadow-lg"
                      : "bg-gradient-to-r from-pink-500 to-purple-500 border-pink-400 text-white shadow-lg"
                    : "bg-black/60 border-blue-900 text-blue-200 hover:bg-blue-900/60 hover:border-blue-400"
                }
                font-semibold text-base shadow
              `}
            >
              {o.text}
            </button>
          ))}
        </div>

        {/* Feedback */}
        {answered && (
          <div className="mb-6">
            {isCorrect ? (
              <div className="text-green-400 font-bold">✅ Bonne réponse !</div>
            ) : (
              <div className="text-pink-400 font-bold">
                ❌ Mauvaise réponse.{" "}
                {correctOption && (
                  <>
                    Bonne réponse : <span className="underline">{correctOption.text}</span>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow hover:scale-105 transition"
          >
            {index + 1 === total ? "Terminer" : "Suivant"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiSummerizer;