import React from "react";
import PressionMars from "./pressionMars";
import TempMars from "./components/TempMars";
import KpiCard from "./components/KpiCard";
import NextWeekKpi from "./components/NextWeek.tsx";
import StarryBackground from "./components/StarryBackground";

export default function Mars() {
  // ISS data
  const issMin = 18.5;
  const issMax = 26.8;
  const issMean = 22.76;
  const issNextWeek = 26.058;

  // Mars data
  const marsMin = -72.5;
  const marsMax = -26.5;
  const marsMean = -44.92;
  const marsNextWeek = -130;

  // Human comfort / effects messages
  const humanEffectMars = `Mars temperatures are extreme: -72°C to -26°C. 
  Humans would need specialized suits, and prolonged exposure could cause hypothermia, frostbite, or cognitive impairment. 🥶`;

  const scientificInsightMars = `Scientific insight: Understanding these temperature extremes is crucial for 
  habitat insulation, rover operation planning, and designing thermal protection for astronauts. 
  Mars can swing from -70°C at night to -26°C during the day, requiring careful timing of EVA (Extra-Vehicular Activities).`;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start bg-black overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover"
        src="/mars-bg.mp4" // mettre la vidéo dans le dossier public
      />

      {/* Optional Starry Background */}
      <StarryBackground />

      {/* Title over Video */}
      <div className="relative z-10 mt-16 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
          🔴 Exploring Mars
        </h1>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mt-12 w-full max-w-7xl mx-auto flex flex-col gap-8 p-4 bg-black/80 rounded-2xl shadow-xl">
        <PressionMars />
        <div className="flex flex-col md:flex-row gap-6 items-stretch">
          <div className="flex-1 bg-black/70 rounded-xl shadow-xl p-6 border border-purple-900">
            <h2 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Mars Temperature Forecast — Space Engineering
            </h2>
            <TempMars />
            <p className="mt-3 text-center text-purple-200">
              Mars is unforgiving. Only the hardiest equipment survives 🥶
            </p>
            {/* Human effects card */}
            <div className="mt-6 bg-purple-900/60 rounded-xl p-4 border border-purple-700 shadow-md text-center text-purple-200">
              <h3 className="font-bold mb-2">👨‍🚀 Human Survival Insight</h3>
              <p className="text-sm">{humanEffectMars}</p>
            </div>
            {/* Scientific info card */}
            <div className="mt-4 bg-blue-900/60 rounded-xl p-4 border border-blue-700 shadow-md text-center text-blue-200">
              <h3 className="font-bold mb-2">🔬 Scientific Insight</h3>
              <p className="text-sm">{scientificInsightMars}</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 w-full md:w-1/3">
            <KpiCard 
              min={marsMin} max={marsMax} mean={marsMean} 
              colorMin="bg-blue-900/60" colorMax="bg-pink-900/60" colorMean="bg-purple-900/60"
              iconMin="❄" iconMax="🔥" iconMean="⚠"
              descriptionMin="Extremely cold low, danger for machinery."
              descriptionMax="Extreme high, still freezing."
              descriptionMean="Average temp: harsh conditions across the surface."
            />
            <NextWeekKpi 
              title="Mars Next Week"
              date="2025-10-11"
              value={marsNextWeek}
              unit="°C"
              color="bg-purple-900/60"
              icon="🥶"
              description="Mission control alert: -130°C ahead! Gear required!"
            />
          </div>
        </div>
      </div>
    </div>
  );
}