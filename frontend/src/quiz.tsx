import React, { useState } from "react";
import QUESTIONS from "./questions";
import type { Question } from "./questions";
import './chatbot.css';
import './chatbot.tsx';
const Quiz: React.FC = () => {
  if (!Array.isArray(QUESTIONS) || QUESTIONS.length === 0) {
    return (
      <div style={{ padding: 24, color: "#fff", background: "#111" }}>
        ⚠️ Données indisponibles : vérifie <code>src/questions.ts</code> (export default)
        et l’import <code>import QUESTIONS from "./questions"</code>.
      </div>
    );
  }

  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [showCongrats, setShowCongrats] = useState(false);

  const question: Question = QUESTIONS[index];
  const total = QUESTIONS.length;

  const correctOption = question.options.find((o) => o.correct);
  const isCorrect =
    selected ? question.options.find((o) => o.id === selected)?.correct === true : false;

  function handleSelect(id: string) {
    if (answered) return;
    setSelected(id);
    setAnswered(true);
  }

  function handleNext() {
    if (index + 1 < total) {
      setIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setShowCongrats(true);
      setTimeout(() => (window.location.href = "/"), 2000);
    }
  }

  if (showCongrats) {
    return (
      <div className="space-bg min-h-screen flex items-center justify-center p-6">
        <div className="glass-card p-8 text-center">
          <h1 className="title-neon text-3xl mb-2">🎉 Bravo !</h1>
          <p className="text-slate-200">Vous avez terminé le quiz. Redirection…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-bg min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl w-full glass-card p-6">
        {/* En-tête */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="title-neon text-3xl">Space Explorer Quiz</h1>
          <span className="text-slate-300 text-sm">
            Question {index + 1} / {total}
          </span>
        </div>

        {/* Question */}
        <div className="text-lg font-semibold text-slate-100 mb-4">
          {question.prompt}
        </div>

        {/* Options */}
        <div className="grid gap-3 mb-5">
          {question.options.map((o) => (
            <button
              key={o.id}
              disabled={answered}
              onClick={() => handleSelect(o.id)}
              className={`option ${selected === o.id ? "option-selected" : ""}`}
            >
              {o.text}
            </button>
          ))}
        </div>

        {/* Feedback */}
        {answered && (
          <div className="mb-6">
            {isCorrect ? (
              <div className="text-green-400">✅ Bonne réponse !</div>
            ) : (
              <div className="text-red-400">
                ❌ Mauvaise réponse.{" "}
                {correctOption && (
                  <>
                    Bonne réponse : <strong>{correctOption.text}</strong>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end">
          <button onClick={handleNext} className="btn-accent">
            {index + 1 === total ? "Terminer" : "Suivant"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;