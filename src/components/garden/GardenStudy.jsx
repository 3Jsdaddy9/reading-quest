import { useState } from 'react';
import { gardenBooks } from '../../data/books';
import './GardenStudy.css';

const STEPS = [
  { id: 'listen', label: 'YouTube 듣기', icon: '🎧', desc: 'YouTube 리드얼라우드를 먼저 들어요 (1회)' },
  { id: 'echo', label: '따라 읽기', icon: '🗣️', desc: '엄마가 한 줄씩 읽으면 아이가 따라해요 (3회)' },
  { id: 'solo', label: '혼자 읽기', icon: '📖', desc: '이제 아이가 혼자 읽어봐요!' },
  { id: 'sticker', label: '스티커 받기', icon: '⭐', desc: '오늘 열심히 읽은 아이에게 스티커를!' },
];

export default function GardenStudy({ profile, data, onComplete, onBack }) {
  const completedSessions = Object.keys(data.sessionHistory || {}).length;
  const bookIdx = Math.min(Math.floor(completedSessions / 3), gardenBooks.length - 1);
  const book = gardenBooks[bookIdx];

  const [stepIdx, setStepIdx] = useState(0);
  const [echoDone, setEchoDone] = useState(0);
  const step = STEPS[stepIdx];
  const isLast = stepIdx === STEPS.length - 1;

  const canAdvance = () => {
    if (step.id === 'echo') return echoDone >= 3;
    return true;
  };

  const nextStep = () => {
    if (isLast) {
      onComplete({ bookId: book.id, streakUpdated: true });
    } else {
      setStepIdx((i) => i + 1);
    }
  };

  return (
    <div className="garden-study">
      <header className="garden-study__header">
        <button onClick={onBack} className="garden-study__back">◀</button>
        <span>{book.coverEmoji} {book.title}</span>
      </header>

      {/* 진행 */}
      <div className="garden-study__progress">
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            className={[
              'garden-study__dot',
              i < stepIdx ? 'done' : '',
              i === stepIdx ? 'active' : '',
            ].join(' ')}
          />
        ))}
      </div>

      <div className="garden-study__card">
        <div className="garden-study__icon">{step.icon}</div>
        <h2>{step.label}</h2>
        <p className="garden-study__desc">{step.desc}</p>

        {step.id === 'listen' && (
          <div className="garden-study__action">
            <a
              href={`https://www.youtube.com/watch?v=${book.youtubeId}`}
              target="_blank"
              rel="noreferrer"
              className="garden-study__yt-btn"
            >
              ▶️ YouTube 열기
            </a>
            <p className="garden-study__tip">💡 {book.readingTip}</p>
          </div>
        )}

        {step.id === 'echo' && (
          <div className="garden-study__echo">
            <div className="garden-study__echo-circles">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`garden-study__echo-circle ${echoDone >= n ? 'done' : ''}`}
                >
                  {echoDone >= n ? '🌸' : n}
                </div>
              ))}
            </div>
            {echoDone < 3 && (
              <button
                className="garden-study__echo-btn"
                onClick={() => setEchoDone((n) => Math.min(n + 1, 3))}
              >
                1회 완료 ✔
              </button>
            )}
          </div>
        )}

        {step.id === 'sticker' && (
          <div className="garden-study__sticker">
            <div className="garden-study__sticker-big">{book.stickerEmoji}</div>
            <p>🎉 오늘도 잘했어요!</p>
            <p>정원에 꽃이 한 송이 더 피었어요 🌸</p>
          </div>
        )}

        <button
          className="garden-study__next"
          onClick={nextStep}
          disabled={!canAdvance()}
        >
          {isLast ? '🌸 완료!' : '다음 →'}
        </button>
      </div>
    </div>
  );
}
