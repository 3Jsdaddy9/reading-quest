import { useState } from 'react';
import './Onboarding.css';

const JAY_AVATARS = [
  { id: 'warrior', emoji: '⚔️', name: '전사' },
  { id: 'explorer', emoji: '🧭', name: '탐험가' },
  { id: 'wizard', emoji: '🧙', name: '마법사' },
  { id: 'archer', emoji: '🏹', name: '궁수' },
];

const GARDEN_AVATARS = [
  { id: 'fairy', emoji: '🧚', name: '요정' },
  { id: 'flower', emoji: '🌸', name: '꽃' },
  { id: 'butterfly', emoji: '🦋', name: '나비' },
  { id: 'bunny', emoji: '🐰', name: '토끼' },
];

export default function Onboarding({ mode, onComplete }) {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);
  const [name, setName] = useState('');

  const avatars = mode === 'jay' ? JAY_AVATARS : GARDEN_AVATARS;
  const isJay = mode === 'jay';

  const handleComplete = () => {
    if (!selected) return;
    onComplete({
      avatar: selected.emoji,
      avatarId: selected.id,
      name: name || (isJay ? 'Jay' : '우리 딸'),
      level: 1,
      xp: 0,
      coins: 0,
      flowers: 0,
      streak: 0,
      weeklyWords: [],
      sessionHistory: [],
    });
  };

  return (
    <div className={`onboarding onboarding--${mode}`}>
      {step === 1 && (
        <div className="onboarding__step">
          <div className="onboarding__header">
            {isJay ? (
              <>
                <h1>⚔️ 영어 던전 퀘스트</h1>
                <p>캐릭터를 선택하세요!</p>
              </>
            ) : (
              <>
                <h1>🌸 마법 책 정원</h1>
                <p>오늘의 가이드를 선택하세요!</p>
              </>
            )}
          </div>

          <div className="onboarding__avatars">
            {avatars.map((av) => (
              <button
                key={av.id}
                className={`avatar-btn ${selected?.id === av.id ? 'selected' : ''}`}
                onClick={() => setSelected(av)}
              >
                <span className="avatar-btn__emoji">{av.emoji}</span>
                <span className="avatar-btn__name">{av.name}</span>
              </button>
            ))}
          </div>

          <button
            className="onboarding__next"
            disabled={!selected}
            onClick={() => setStep(2)}
          >
            선택! →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="onboarding__step">
          <div className="onboarding__header">
            <div className="onboarding__avatar-preview">{selected?.emoji}</div>
            {isJay ? (
              <>
                <h2>탐험가 이름은?</h2>
                <p>(비워두면 "Jay"로 시작해요)</p>
              </>
            ) : (
              <>
                <h2>아이 이름은?</h2>
                <p>(비워두면 "우리 딸"로 시작해요)</p>
              </>
            )}
          </div>

          <input
            className="onboarding__name-input"
            type="text"
            placeholder={isJay ? 'Jay' : '우리 딸'}
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={10}
          />

          <div className="onboarding__buttons">
            <button className="onboarding__back" onClick={() => setStep(1)}>← 뒤로</button>
            <button className="onboarding__start" onClick={handleComplete}>
              {isJay ? '⚔️ 퀘스트 시작!' : '🌸 정원 시작!'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
