import { useState } from 'react';
import { useStorage } from './hooks/useStorage';
import Onboarding from './components/shared/Onboarding';
import JayApp from './components/jay/JayApp';
import GardenApp from './components/garden/GardenApp';
import ModeSelect from './components/shared/ModeSelect';
import './App.css';

export default function App() {
  const [jayProfile, setJayProfile] = useStorage('jay-profile', null);
  const [gardenProfile, setGardenProfile] = useStorage('garden-profile', null);
  const [currentMode, setCurrentMode] = useStorage('current-mode', null);
  const [onboarding, setOnboarding] = useState(null);

  const handleOnboardingComplete = (mode, profile) => {
    if (mode === 'jay') setJayProfile(profile);
    else setGardenProfile(profile);
    setCurrentMode(mode);
    setOnboarding(null);
  };

  const handleModeSelect = (mode) => {
    if (mode === 'jay' && !jayProfile) setOnboarding('jay');
    else if (mode === 'garden' && !gardenProfile) setOnboarding('garden');
    else setCurrentMode(mode);
  };

  if (onboarding) {
    return (
      <Onboarding
        mode={onboarding}
        onComplete={(profile) => handleOnboardingComplete(onboarding, profile)}
      />
    );
  }

  if (!currentMode) {
    return (
      <ModeSelect
        onSelect={handleModeSelect}
        jayProfile={jayProfile}
        gardenProfile={gardenProfile}
      />
    );
  }

  if (currentMode === 'jay') {
    return <JayApp profile={jayProfile} onBack={() => setCurrentMode(null)} />;
  }

  return <GardenApp profile={gardenProfile} onBack={() => setCurrentMode(null)} />;
}
