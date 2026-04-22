import { gardenBooks } from '../../data/books';
import './GardenHome.css';

function FlowerGarden({ count }) {
  const max = Math.min(count, 20);
  const flowers = ['🌸', '🌼', '🌺', '🌻', '💐', '🌷'];
  return (
    <div className="flower-garden">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className="flower-garden__flower" style={{
          animationDelay: `${(i * 0.1).toFixed(1)}s`,
        }}>
          {flowers[i % flowers.length]}
        </span>
      ))}
      {count === 0 && <span className="flower-garden__empty">첫 꽃을 피워봐요! 🌱</span>}
    </div>
  );
}

export default function GardenHome({ profile, data, onStudy, onSummary, onBack }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayDone = data.sessionHistory?.[todayStr]?.completed;

  // 현재 레벨에 맞는 책 선택
  const completedSessions = Object.keys(data.sessionHistory || {}).length;
  const bookIdx = Math.min(Math.floor(completedSessions / 3), gardenBooks.length - 1);
  const todayBook = gardenBooks[bookIdx];

  return (
    <div className="garden-home">
      {/* 헤더 */}
      <header className="garden-home__header">
        <button className="garden-home__back" onClick={onBack}>◀</button>
        <div className="garden-home__title">
          <span>{profile?.avatar || '🌸'}</span>
          <h1>마법 책 정원</h1>
        </div>
        <div className="garden-home__flowers-count">
          🌸 {data.flowers}
        </div>
      </header>

      {/* 스트릭 */}
      {data.streak > 0 && (
        <div className="garden-home__streak">
          🌟 {data.streak}일째 꽃이 피고 있어요!
        </div>
      )}

      {/* 꽃 정원 시각화 */}
      <section className="garden-home__garden">
        <FlowerGarden count={data.flowers} />
      </section>

      {/* 오늘의 가이드 */}
      <section className="garden-home__guide">
        <div className="garden-home__guide-card">
          <div className="garden-home__guide-icon">{todayBook.coverEmoji}</div>
          <div className="garden-home__guide-content">
            <h3>오늘 읽어주세요</h3>
            <p className="garden-home__book-title">{todayBook.title}</p>
            <p className="garden-home__book-author">by {todayBook.author}</p>
            <p className="garden-home__tip">💡 {todayBook.readingTip}</p>
          </div>
        </div>

        <div className="garden-home__actions">
          <a
            href={`https://www.youtube.com/watch?v=${todayBook.youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="garden-home__yt-btn"
          >
            ▶️ YouTube 리드얼라우드
          </a>

          {!todayDone ? (
            <button className="garden-home__start-btn" onClick={onStudy}>
              🌸 오늘 학습 시작
            </button>
          ) : (
            <div className="garden-home__done">
              ✅ 오늘 완료! 꽃 한 송이 피었어요 🌸
            </div>
          )}
        </div>
      </section>

      {/* 연속 학습 달력 */}
      <section className="garden-home__calendar">
        <h4>이번 주 기록</h4>
        <div className="garden-home__week">
          {['월', '화', '수', '목', '금'].map((day, i) => {
            const date = new Date();
            const dayOfWeek = date.getDay();
            const monday = new Date(date);
            monday.setDate(date.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
            const d = new Date(monday);
            d.setDate(monday.getDate() + i);
            const dateKey = d.toISOString().split('T')[0];
            const done = data.sessionHistory?.[dateKey]?.completed;

            return (
              <div key={day} className={`garden-home__day ${done ? 'done' : ''}`}>
                <span>{day}</span>
                <span>{done ? '🌸' : '🌱'}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
