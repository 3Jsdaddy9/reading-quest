import './JayTrophy.css';

const MILESTONES = [
  { xp: 0, label: '신입 모험가', icon: '🌱' },
  { xp: 100, label: '견습 탐험가', icon: '⚔️' },
  { xp: 300, label: '숙련 전사', icon: '🛡️' },
  { xp: 600, label: '영웅', icon: '🦸' },
  { xp: 1000, label: '전설', icon: '👑' },
];

export default function JayTrophy({ data, onBack }) {
  const level = Math.floor(data.xp / 100) + 1;
  const milestone = MILESTONES.slice().reverse().find((m) => data.xp >= m.xp) || MILESTONES[0];
  const completedDays = Object.values(data.sessionHistory || {}).filter((s) => s.completed).length;
  const totalWords = (data.weeklyWords || []).length;

  return (
    <div className="jay-trophy">
      <header className="jay-trophy__header">
        <button onClick={onBack} className="jay-trophy__back">◀</button>
        <h2>🏆 내 기록</h2>
      </header>

      <div className="jay-trophy__hero">
        <div className="jay-trophy__milestone-icon">{milestone.icon}</div>
        <h3 className="jay-trophy__milestone">{milestone.label}</h3>
        <p className="jay-trophy__lv">Lv.{level} · {data.xp} XP</p>
      </div>

      <div className="jay-trophy__stats">
        <div className="jay-trophy__stat">
          <span className="jay-trophy__stat-val">🔥 {data.streak}</span>
          <span className="jay-trophy__stat-label">연속 일수</span>
        </div>
        <div className="jay-trophy__stat">
          <span className="jay-trophy__stat-val">📚 {completedDays}</span>
          <span className="jay-trophy__stat-label">완료 세션</span>
        </div>
        <div className="jay-trophy__stat">
          <span className="jay-trophy__stat-val">🪙 {data.coins}</span>
          <span className="jay-trophy__stat-label">코인</span>
        </div>
        <div className="jay-trophy__stat">
          <span className="jay-trophy__stat-val">✏️ {totalWords}</span>
          <span className="jay-trophy__stat-label">수집 단어</span>
        </div>
      </div>

      {data.weeklyWords?.length > 0 && (
        <div className="jay-trophy__words">
          <h4>이번 주 단어 📒</h4>
          <div className="jay-trophy__word-list">
            {data.weeklyWords.slice(-20).map((w, i) => (
              <span key={i} className="jay-trophy__word-tag">{w}</span>
            ))}
          </div>
        </div>
      )}

      <div className="jay-trophy__milestones">
        <h4>레벨 로드맵</h4>
        {MILESTONES.map((m) => (
          <div key={m.xp} className={`jay-trophy__milestone-row ${data.xp >= m.xp ? 'unlocked' : ''}`}>
            <span>{m.icon}</span>
            <span>{m.label}</span>
            <span>{m.xp} XP</span>
            <span>{data.xp >= m.xp ? '✅' : '🔒'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
