// src/App.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header, StarryBackground } from './LandingPage';
import LandingPage from './LandingPage';
import Moon from './moon';
import Mars from './mars';
import ISS from './iss';
import About from './about';
import AiSummerizer from './ai-summerizer';
import Quiz from './quiz.tsx';


function App() {
  return (
    <div className="relative min-h-screen bg-black">
      {/* Fond étoilé en arrière-plan */}
      <StarryBackground />
      {/* Tout le contenu du site au-dessus du fond étoilé */}
      <div className="relative z-10">
        <Header />
        {/* Ajout d'une marge sous le header */}
        <div style={{ marginTop: "4rem" }} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/moon" element={<Moon />} />
          <Route path="/mars" element={<Mars />} />
          <Route path="/iss" element={<ISS />} />
          <Route path="/about" element={<About />} />
          <Route path="/ai-summerizer" element={<AiSummerizer />} />
          
        </Routes>
      </div>
    </div>
  );
}

export default App;