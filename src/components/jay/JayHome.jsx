import { useState } from 'react';
import { jayBooks } from '../../data/books';
import './JayHome.css';

const XP_PER_LEVEL = 100;
const DAYS = ['월', '화', '수', '목', '금'];

function getWeekDates() {
  const today = new Date();
  const day = today.getDay(); // 0=일, 1=월
  const monday = new Date(today);
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });
}

export default function JayHome({ profile, data, onStudy, onBoss, onBack }) {
  const weekDates = getWeekDates();
  const todayStr = new Date().toISOString().split('T')[0];
  const todayIdx = weekDates.indexOf(todayStr);

  const xpInLevel = data.xp % XP_PER_LEVEL;
  const xpPercent = (xpInLevel / XP_PER_LEVEL) * 100;
  const currentLevel = Math.floor(data.xp / XP_PER_LEVEL) + 1;

  const currentBook = jayBooks.find(b => b.level === Math.min(currentLevel, 3)) || jayBooks[0];
  const isFriday = new Date().getDay() === 5;
  const hasWeeklyWords = data.weeklyWords.length >= 3;

  return (
    <div className="jay-home">
      {/* 헤더 */}
      <header className="jay-home__header">
        <button className="jay-home__back" onClick={onBack}>◀</button>
        <div className="jay-home__profile">
          <span className="jay-home__avatar">{profile?.avatar || '⚔️'}</span>
          <span className="jay-home__name">{profile?.name || 'Jay'}</span>
          <span className="jay-home__lv">Lv.{currentLevel}</span>
        </div>
        <div className="jay-home__coins">🪙 {data.coins}</div>
      </header>

      {/* XP 바 */}
      <div className="jay-home__xp">
        <div className="jay-home__xp-bar">
          <div className="jay-home__xp-fill" style={{ width: `${xpPercent}%` }} />
        </div>
        <span className="jay-home__xp-text">{xpInLevel} / {XP_PER_LEVEL} XP</span>
      </div>

      {/* 연속 스트릭 */}
      <div className="jay-home__streak">
        🔥 {data.streak}일 연속 퀘스트 중!
      </div>

      {/* 주간 달력 */}
      <section className="jay-home__calendar">
        <h3>이번 주 퀘스트</h3>
        <div className="jay-home__week">
          {weekDates.map((date, i) => {
            const isToday = date === todayStr;
            const isDone = data.sessionHistory?.[date]?.completed;
            const isPast = new Date(date) < new Date(todayStr);
            const isFutureDay = new Date(date) > new Date(todayStr);

            return (
              <button
                key={date}
                className={[
                  'jay-home__day',
                  isToday ? 'today' : '',
                  isDone ? 'done' : '',
                  isFutureDay ? 'future' : '',
                ].join(' ')}
                onClick={() => !isFutureDay && onStudy(date)}
                disabled={isFutureDay}
              >
                <span className="jay-home__day-label">{DAYS[i]}</span>
                <span className="jay-home__day-icon">
                  {isDone ? '✅' : isToday ? '⚔️' : isPast ? '💤' : '🔒'}
                </span>
                <span className="jay-home__day-date">{date.slice(8)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 오늘의 미션 */}
      <section className="jay-home__mission">
        <div className="jay-home__mission-card">
          <div className="jay-home__mission-book">{currentBook.coverEmoji}</div>
          <div className="jay-home__mission-info">
            <h4>오늘의 퀘스트</h4>
            <p className="jay-home__mission-title">{currentBook.title}</p>
            <p className="jay-home__mission-sub">에코 리딩 {currentBook.echoPages}페이지</p>
          </div>
          {!data.sessionHistory?.[todayStr]?.completed ? (
            <button
              className="jay-home__mission-btn"
              onClick={() => onStudy(todayStr)}
            >
              시작! ⚔️
            </button>
          ) : (
            <span className="jay-home__mission-done">완료! ✅</span>
          )}
        </div>
      </section>

      {/* 주간 보스 */}
      {(isFriday || hasWeeklyWords) && (
        <section className="jay-home__boss-banner">
          <button className="jay-home__boss-btn" onClick={onBoss}>
            <span>👾 주간 보스 배틀</span>
            <span className="jay-home__boss-sub">
              {data.weeklyWords.length}개 단어로 도전!
            </span>
          </button>
        </section>
      )}
    </div>
  );
}
