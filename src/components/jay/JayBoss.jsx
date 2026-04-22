import { useState, useEffect, useCallback } from 'react';
import './JayBoss.css';

const FALLBACK_WORDS = ['adventure', 'explore', 'ancient', 'treasure', 'mystery', 'discover'];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function JayBoss({ data, onComplete, onBack }) {
  const wordPool = data.weeklyWords.length >= 4
    ? data.weeklyWords.slice(-10)
    : [...data.weeklyWords, ...FALLBACK_WORDS].slice(0, 8);

  const pairs = shuffle(wordPool.slice(0, 6));
  const cards = shuffle([...pairs.map((w, i) => ({ id: `q${i}`, word: w, type: 'word' })),
                         ...pairs.map((w, i) => ({ id: `a${i}`, word: w, type: 'match' }))]);

  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (gameOver) return;
    if (timeLeft <= 0) { setGameOver(true); return; }
    const t = setTimeout(() => setTimeLeft((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, gameOver]);

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      setGameOver(true);
    }
  }, [matched, cards.length]);

  const handleFlip = useCallback((card) => {
    if (gameOver) return;
    if (flipped.length === 2) return;
    if (matched.includes(card.id)) return;
    if (flipped.find((c) => c.id === card.id)) return;

    const newFlipped = [...flipped, card];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      if (newFlipped[0].word === newFlipped[1].word && newFlipped[0].id !== newFlipped[1].id) {
        setMatched((prev) => [...prev, newFlipped[0].id, newFlipped[1].id]);
        setScore((s) => s + 10);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  }, [flipped, matched, gameOver]);

  const coinsEarned = Math.floor(score * (timeLeft > 0 ? 1.5 : 1));
  const allMatched = matched.length === cards.length;

  return (
    <div className="jay-boss">
      <header className="jay-boss__header">
        <button onClick={onBack} className="jay-boss__back">◀</button>
        <h2>👾 주간 보스 배틀</h2>
        <div className={`jay-boss__timer ${timeLeft <= 10 ? 'urgent' : ''}`}>
          ⏱ {timeLeft}초
        </div>
      </header>

      <p className="jay-boss__desc">같은 단어 카드를 찾아라!</p>

      {!gameOver ? (
        <div className="jay-boss__grid">
          {cards.map((card) => {
            const isFlipped = flipped.find((c) => c.id === card.id);
            const isMatched = matched.includes(card.id);
            return (
              <button
                key={card.id}
                className={[
                  'jay-boss__card',
                  isFlipped || isMatched ? 'revealed' : '',
                  isMatched ? 'matched' : '',
                ].join(' ')}
                onClick={() => handleFlip(card)}
              >
                {isFlipped || isMatched ? card.word : '❓'}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="jay-boss__result">
          {allMatched ? (
            <>
              <div className="jay-boss__win">🏆 보스 처치!</div>
              <p>점수: {score}점</p>
              <p>획득: 🪙 {coinsEarned} 코인</p>
            </>
          ) : (
            <>
              <div className="jay-boss__lose">😅 아쉽다...</div>
              <p>맞춘 쌍: {matched.length / 2}개</p>
              <p>획득: 🪙 {Math.floor(score * 0.5)} 코인</p>
            </>
          )}
          <button
            className="jay-boss__done"
            onClick={() => onComplete({ coinsEarned: allMatched ? coinsEarned : Math.floor(score * 0.5) })}
          >
            홈으로 →
          </button>
        </div>
      )}

      <div className="jay-boss__score">현재 점수: {score}점</div>
    </div>
  );
}
