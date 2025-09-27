import React, { useState } from 'react';
import SplashScreen from './src/screens/SplashScreen';
import Dashboard from './src/screens/Dashboard';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return showSplash
    ? <SplashScreen onFinish={() => setShowSplash(false)} />
    : <Dashboard />;
}

export default App;
