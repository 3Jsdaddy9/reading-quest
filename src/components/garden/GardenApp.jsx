import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import GardenHome from './GardenHome';
import GardenStudy from './GardenStudy';
import GardenSummary from './GardenSummary';
import './GardenApp.css';

export default function GardenApp({ profile, onBack }) {
  const [gardenData, setGardenData] = useStorage('garden-data', {
    flowers: 0,
    streak: 0,
    sessionHistory: {},
    weeklyStats: { sessions: 0, totalMinutes: 0 },
  });
  const [screen, setScreen] = useState('home');

  const completeSession = (result) => {
    const dateKey = new Date().toISOString().split('T')[0];
    setGardenData((prev) => ({
      ...prev,
      flowers: prev.flowers + 1,
      streak: result.streakUpdated ? prev.streak + 1 : prev.streak,
      sessionHistory: {
        ...prev.sessionHistory,
        [dateKey]: { completed: true, bookId: result.bookId },
      },
      weeklyStats: {
        sessions: prev.weeklyStats.sessions + 1,
        totalMinutes: prev.weeklyStats.totalMinutes + 15,
      },
    }));
    setScreen('home');
  };

  return (
    <div className="garden-app">
      {screen === 'home' && (
        <GardenHome
          profile={profile}
          data={gardenData}
          onStudy={() => setScreen('study')}
          onSummary={() => setScreen('summary')}
          onBack={onBack}
        />
      )}
      {screen === 'study' && (
        <GardenStudy
          profile={profile}
          data={gardenData}
          onComplete={completeSession}
          onBack={() => setScreen('home')}
        />
      )}
      {screen === 'summary' && (
        <GardenSummary
          data={gardenData}
          onBack={() => setScreen('home')}
        />
      )}

      {screen === 'home' && (
        <nav className="garden-nav">
          <button className="garden-nav__btn active" onClick={() => setScreen('home')}>
            🌸 오늘
          </button>
          <button className="garden-nav__btn" onClick={() => setScreen('summary')}>
            📊 주간 요약
          </button>
        </nav>
      )}
    </div>
  );
}
