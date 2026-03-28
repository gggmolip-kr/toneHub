import React, { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { HomeScreen } from './screens/HomeScreen';
import { BuilderScreen } from './screens/BuilderScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { useToneStore } from './store/useToneStore';

type Screen = 'home' | 'builder' | 'history';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const loadSnapshot = useToneStore((s) => s.loadSnapshot);

  const handleLoadSnapshot = useCallback(
    (snapshotId: string) => {
      loadSnapshot(snapshotId);
      setScreen('builder');
    },
    [loadSnapshot]
  );

  return (
    <>
      <StatusBar style="light" />
      {screen === 'home' && (
        <HomeScreen
          onCreateTone={() => setScreen('builder')}
          onLoadSnapshot={handleLoadSnapshot}
        />
      )}
      {screen === 'builder' && (
        <BuilderScreen
          onBack={() => setScreen('home')}
          onGoToHistory={() => setScreen('history')}
        />
      )}
      {screen === 'history' && (
        <HistoryScreen onBack={() => setScreen('builder')} />
      )}
    </>
  );
}
