import { useState } from 'react';
import { jayBooks } from '../../data/books';
import './JayStudy.css';

const STEPS = [
  { id: 'listen', label: '오디오 듣기', icon: '🎧', desc: 'YouTube 리드얼라우드 1회 듣기' },
  { id: 'echo', label: '따라 읽기', icon: '🗣️', desc: '3회 따라 읽기' },
  { id: 'solo', label: '혼자 읽기', icon: '📖', desc: '혼자서 1회 읽기' },
  { id: 'words', label: '단어 체크', icon: '✏️', desc: '모르는 단어 입력' },
  { id: 'youtube', label: 'YouTube 시청', icon: '▶️', desc: '오늘의 YouTube 5분' },
];

export default function JayStudy({ profile, data, date, onComplete, onBack }) {
  const currentLevel = Math.floor(data.xp / 100) + 1;
  const book = jayBooks.find(b => b.level === Math.min(currentLevel, 3)) || jayBooks[0];

  const [stepIdx, setStepIdx] = useState(0);
  const [echoDone, setEchoDone] = useState(0);
  const [unknownWords, setUnknownWords] = useState([]);
  const [wordInput, setWordInput] = useState('');
  const [youtubeOpen, setYoutubeOpen] = useState(false);

  const step = STEPS[stepIdx];
  const isLast = stepIdx === STEPS.length - 1;

  const addWord = () => {
    const w = wordInput.trim();
    if (w && !unknownWords.includes(w)) {
      setUnknownWords((prev) => [...prev, w]);
    }
    setWordInput('');
  };

  const removeWord = (w) => setUnknownWords((prev) => prev.filter((x) => x !== w));

  const nextStep = () => {
    if (isLast) {
      onComplete({
        xpEarned: 30,
        coinsEarned: 10 + unknownWords.length,
        streakUpdated: true,
        newWords: unknownWords,
        bookId: book.id,
      });
    } else {
      setStepIdx((i) => i + 1);
    }
  };

  const canAdvance = () => {
    if (step.id === 'echo') return echoDone >= 3;
    if (step.id === 'words') return true;
    return true;
  };

  return (
    <div className="jay-study">
      {/* 헤더 */}
      <header className="jay-study__header">
        <button onClick={onBack} className="jay-study__back">◀</button>
        <span className="jay-study__book">{book.coverEmoji} {book.title}</span>
        <span className="jay-study__date">{date}</span>
      </header>

      {/* 진행 바 */}
      <div className="jay-study__progress">
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            className={[
              'jay-study__step-dot',
              i < stepIdx ? 'done' : '',
              i === stepIdx ? 'active' : '',
            ].join(' ')}
          />
        ))}
      </div>

      {/* 현재 단계 */}
      <div className="jay-study__card">
        <div className="jay-study__step-icon">{step.icon}</div>
        <h2 className="jay-study__step-label">{step.label}</h2>
        <p className="jay-study__step-desc">{step.desc}</p>

        {/* 오디오 듣기 */}
        {step.id === 'listen' && (
          <div className="jay-study__youtube">
            <p>YouTube에서 리드얼라우드를 들으세요</p>
            <a
              href={`https://www.youtube.com/watch?v=${book.youtubeId}`}
              target="_blank"
              rel="noreferrer"
              className="jay-study__yt-btn"
            >
              ▶️ YouTube 열기
            </a>
            <p className="jay-study__hint">다 들었으면 아래 버튼을 누르세요!</p>
          </div>
        )}

        {/* 따라 읽기 */}
        {step.id === 'echo' && (
          <div className="jay-study__echo">
            <div className="jay-study__echo-count">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`jay-study__echo-circle ${echoDone >= n ? 'done' : ''}`}
                >
                  {echoDone >= n ? '✅' : n}
                </div>
              ))}
            </div>
            <p className="jay-study__echo-hint">
              {echoDone < 3 ? `${3 - echoDone}번 더 따라 읽어요!` : '완벽해! 다음으로!'}
            </p>
            {echoDone < 3 && (
              <button
                className="jay-study__echo-btn"
                onClick={() => setEchoDone((n) => Math.min(n + 1, 3))}
              >
                1회 완료 ✔
              </button>
            )}
          </div>
        )}

        {/* 단어 체크 */}
        {step.id === 'words' && (
          <div className="jay-study__words">
            <div className="jay-study__word-input-row">
              <input
                className="jay-study__word-input"
                placeholder="모르는 단어 입력..."
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addWord()}
              />
              <button className="jay-study__word-add" onClick={addWord}>+</button>
            </div>
            <div className="jay-study__word-list">
              {unknownWords.map((w) => (
                <span key={w} className="jay-study__word-tag">
                  {w}
                  <button onClick={() => removeWord(w)}>×</button>
                </span>
              ))}
            </div>
            <p className="jay-study__word-count">
              {unknownWords.length === 0
                ? '모르는 단어가 없으면 그냥 넘어가도 돼요!'
                : `${unknownWords.length}개 단어 저장됨`}
            </p>
          </div>
        )}

        {/* YouTube 시청 */}
        {step.id === 'youtube' && (
          <div className="jay-study__youtube">
            <p>오늘 읽은 책과 관련된 YouTube를 보세요!</p>
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(book.keywords.join(' ') + ' for kids')}`}
              target="_blank"
              rel="noreferrer"
              className="jay-study__yt-btn"
            >
              🔍 유튜브에서 찾기
            </a>
            <p className="jay-study__hint">5분 정도 보고 오면 돼요!</p>
          </div>
        )}

        {/* 다음 버튼 */}
        <button
          className="jay-study__next"
          onClick={nextStep}
          disabled={!canAdvance()}
        >
          {isLast ? '🏆 퀘스트 완료!' : '다음 →'}
        </button>
      </div>

      {/* 보상 미리보기 */}
      <div className="jay-study__reward-preview">
        완료 시: +30 XP · +{10 + unknownWords.length} 코인
      </div>
    </div>
  );
}
