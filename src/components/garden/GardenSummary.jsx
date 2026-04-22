import { gardenBooks } from '../../data/books';
import './GardenSummary.css';

export default function GardenSummary({ data, onBack }) {
  const totalSessions = Object.keys(data.sessionHistory || {}).length;
  const thisWeekSessions = data.weeklyStats?.sessions || 0;
  const readBooks = [...new Set(
    Object.values(data.sessionHistory || {}).map((s) => s.bookId).filter(Boolean)
  )];

  return (
    <div className="garden-summary">
      <header className="garden-summary__header">
        <button onClick={onBack} className="garden-summary__back">◀</button>
        <h2>📊 주간 요약</h2>
      </header>

      <div className="garden-summary__hero">
        <div className="garden-summary__flowers">🌸 × {data.flowers}</div>
        <p>총 {data.flowers}송이의 꽃을 피웠어요!</p>
      </div>

      <div className="garden-summary__stats">
        <div className="garden-summary__stat">
          <span className="garden-summary__val">{thisWeekSessions}회</span>
          <span className="garden-summary__label">이번 주 읽기</span>
        </div>
        <div className="garden-summary__stat">
          <span className="garden-summary__val">{data.streak}일</span>
          <span className="garden-summary__label">연속 학습</span>
        </div>
        <div className="garden-summary__stat">
          <span className="garden-summary__val">{totalSessions}회</span>
          <span className="garden-summary__label">전체 세션</span>
        </div>
      </div>

      {readBooks.length > 0 && (
        <div className="garden-summary__books">
          <h4>읽은 책들 📚</h4>
          {readBooks.map((id) => {
            const book = gardenBooks.find((b) => b.id === id);
            if (!book) return null;
            return (
              <div key={id} className="garden-summary__book">
                <span>{book.coverEmoji}</span>
                <span>{book.title}</span>
              </div>
            );
          })}
        </div>
      )}

      <div className="garden-summary__tip">
        <h4>💡 다음 주 팁</h4>
        {data.streak >= 5 ? (
          <p>🌟 {data.streak}일 연속! 이번 주도 같은 시간에 읽어주세요.</p>
        ) : (
          <p>매일 같은 시간에 읽어주면 루틴이 만들어져요. 잠자리 전 10분이 최고예요!</p>
        )}
      </div>
    </div>
  );
}
