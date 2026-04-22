import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import JayHome from './JayHome';
import JayStudy from './JayStudy';
import JayBoss from './JayBoss';
import JayTrophy from './JayTrophy';
import './JayApp.css';

export default function JayApp({ profile, onBack }) {
  const [jayData, setJayData] = useStorage('jay-data', {
    level: profile?.level || 1,
    xp: profile?.xp || 0,
    coins: profile?.coins || 0,
    streak: profile?.streak || 0,
    weeklyWords: [],
    sessionHistory: {},
  });
  const [screen, setScreen] = useState('home'); // home | study | boss | trophy
  const [studyDate, setStudyDate] = useState(null);

  const openStudy = (date) => {
    setStudyDate(date);
    setScreen('study');
  };

  const completeSession = (sessionResult) => {
    const dateKey = studyDate || new Date().toISOString().split('T')[0];
    setJayData((prev) => ({
      ...prev,
      xp: prev.xp + sessionResult.xpEarned,
      coins: prev.coins + sessionResult.coinsEarned,
      streak: sessionResult.streakUpdated ? prev.streak + 1 : prev.streak,
      weeklyWords: [...prev.weeklyWords, ...sessionResult.newWords].slice(-50),
      sessionHistory: {
        ...prev.sessionHistory,
        [dateKey]: { completed: true, ...sessionResult },
      },
    }));
    setScreen('home');
  };

  return (
    <div className="jay-app">
      {screen === 'home' && (
        <JayHome
          profile={profile}
          data={jayData}
          onStudy={openStudy}
          onBoss={() => setScreen('boss')}
          onBack={onBack}
        />
      )}
      {screen === 'study' && (
        <JayStudy
          profile={profile}
          data={jayData}
          date={studyDate}
          onComplete={completeSession}
          onBack={() => setScreen('home')}
        />
      )}
      {screen === 'boss' && (
        <JayBoss
          data={jayData}
          onComplete={(result) => {
            setJayData((prev) => ({
              ...prev,
              coins: prev.coins + result.coinsEarned,
              weeklyWords: [],
            }));
            setScreen('home');
          }}
          onBack={() => setScreen('home')}
        />
      )}
      {screen === 'trophy' && (
        <JayTrophy data={jayData} onBack={() => setScreen('home')} />
      )}

      {screen === 'home' && (
        <nav className="jay-nav">
          <button className="jay-nav__btn active" onClick={() => setScreen('home')}>
            🗺️ 홈
          </button>
          <button className="jay-nav__btn" onClick={() => setScreen('boss')}>
            ⚔️ 보스
          </button>
          <button className="jay-nav__btn" onClick={() => setScreen('trophy')}>
            🏆 트로피
          </button>
        </nav>
      )}
    </div>
  );
}
