import React, { useState } from 'react';
import CameraMood from './components/CameraMood.jsx';
import Player from './components/Player.jsx';
import './index.css';

export default function App() {
  const [mood, setMood] = useState('neutral');
  const [lastMood, setLastMood] = useState('neutral');
  const [cameraOn, setCameraOn] = useState(false);

  const handleMoodChange = (newMood) => {
    setMood(newMood);
    setLastMood(newMood);
  }

  const currentMood = cameraOn ? mood : lastMood;

  // Map moods to card background classes
  const moodClass = {
    neutral: 'card-neutral',
    happy: 'card-happy',
    sad: 'card-sad',
    angry: 'card-angry',
    relaxed: 'card-relaxed'
  }[currentMood] || 'card-neutral';

  return (
    <div className="App">
      <h1>Moodify</h1>

      <div className={`card flex-col`}>
        <h2>Camera Mood Detection</h2>
        <CameraMood
          onMood={handleMoodChange}
          cameraOn={cameraOn}
          setCameraOn={setCameraOn}
        />
      </div>

      <div className={`card flex-col ${moodClass}`}>
        <h2>Current Mood Player</h2>
        <Player mood={currentMood} />
      </div>

      <button onClick={() => setCameraOn(prev => !prev)}>
        {cameraOn ? 'Stop Mood Detection' : 'Start Mood Detection'}
      </button>

      <p>Allow camera access when prompted 👀</p>
    </div>
  );
}
