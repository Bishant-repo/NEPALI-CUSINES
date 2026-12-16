import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { quiz } from '../data/catalog';
import { usePreferences } from '../context/PreferencesContext';

export function CulturalQuiz() {
  const { bestQuizScore, recordQuizScore } = usePreferences();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = quiz[index];

  const handleAnswer = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 < quiz.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      recordQuizScore(score, quiz.length);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="quiz-box">
        <span className="eyebrow">Culinary Heritage Quiz · Completed</span>
        <h3 className="serif" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', marginTop: '0.6rem' }}>
          You scored {score} out of {quiz.length}
        </h3>
        <p style={{ color: 'var(--ink-muted)', marginTop: '0.85rem', maxWidth: '52ch' }}>
          {score >= 7
            ? 'Remarkable knowledge of Nepal’s regional pantries, fermentation traditions, and festival tables.'
            : score >= 5
            ? 'A strong foundation in Nepali culinary culture—explore the regional archive to uncover even deeper mountain and valley traditions.'
            : 'Every dish tells a story of elevation, harvest, and community. Browse the archive and try the quiz again anytime.'}
        </p>

        {bestQuizScore && (
          <p style={{ fontSize: '0.84rem', color: 'var(--terracotta)', marginTop: '0.75rem' }}>
            Personal Best Saved: {bestQuizScore.score}/{bestQuizScore.total}
          </p>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.75rem' }}>
          <button type="button" className="btn btn--forest" onClick={handleRestart}>
            <RotateCcw size={15} /> Retake Quiz
          </button>
          <Link to="/explore" className="btn btn--outline">
            Explore All Dishes <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--rule)', paddingBottom: '0.9rem' }}>
        <span className="eyebrow">
          Question 0{index + 1} / 0{quiz.length}
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--ink-subtle)' }}>
          Score: {score}
          {bestQuizScore ? ` · Best: ${bestQuizScore.score}/${bestQuizScore.total}` : ''}
        </span>
      </div>

      <h3 className="serif" style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.15rem)', marginTop: '1.35rem', lineHeight: 1.2 }}>
        {current.question}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.5rem' }}>
        {current.options.map((option, optIdx) => {
          const isChosen = selected === optIdx;
          const isCorrect = optIdx === current.correctIndex;
          let stateClass = '';
          if (selected !== null) {
            if (isCorrect) stateClass = 'is-correct';
            else if (isChosen) stateClass = 'is-wrong';
          }
          return (
            <button
              key={option}
              type="button"
              disabled={selected !== null}
              className={`quiz-option ${stateClass}`}
              onClick={() => handleAnswer(optIdx)}
            >
              <span>{option}</span>
              {selected !== null && isCorrect && <Check size={17} style={{ color: 'var(--forest)' }} />}
              {selected !== null && isChosen && !isCorrect && <X size={17} style={{ color: 'var(--terracotta)' }} />}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--rule)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--ink-muted)', lineHeight: 1.68 }}>
            <strong style={{ color: selected === current.correctIndex ? 'var(--forest)' : 'var(--terracotta)' }}>
              {selected === current.correctIndex ? 'Correct. ' : 'Not quite. '}
            </strong>
            {current.explanation}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <Link to={`/dish/${current.relatedSlug}`} className="text-link">
              Read related dish entry <ArrowRight size={14} />
            </Link>
            <button type="button" className="btn btn--forest" onClick={handleNext}>
              {index + 1 < quiz.length ? 'Next Question' : 'View Results'} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
