import React from "react";
import ClimateComparator from "./ClimateComparator";
import TempISS from "./components/TempISS";
import TempMars from "./components/TempMars";
import KpiCard from "./components/KpiCard";
import NextWeekKpi from "./components/NextWeek.tsx";
import StarryBackground from "./components/StarryBackground";

export default function ISS() {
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
  const humanEffectISS = `Crew on the ISS experiences optimal thermal conditions 
  (18–26°C). No risk of thermal stress; experiments and daily routines remain unaffected. 🚀`;

  const scientificInsightISS = `Scientific insight: Maintaining 18–26°C ensures metabolic stability, 
  cognitive performance, and proper functioning of sensitive biological experiments.`;

  return (
    <div className="relative min-h-screen bg-black flex flex-col items-center justify-center">
      <StarryBackground />
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-12 p-4">
        {/* ISS Section */}
        <div className="flex flex-col md:flex-row gap-6 items-stretch">
          <div className="flex-1 bg-black/80 rounded-xl shadow-xl p-6 border border-blue-900">
            <h2 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              🌍 ISS Temperature - Calm Orbit
            </h2>
            <TempISS />
            <p className="mt-3 text-center text-blue-200">
              The crew is enjoying stable conditions. Experiments are on track 🚀
            </p>
            {/* Human effects card */}
            <div className="mt-6 bg-blue-900/60 rounded-xl p-4 border border-blue-700 shadow-md text-center text-blue-200">
              <h3 className="font-bold mb-2">👩‍🚀 Human Comfort Insight</h3>
              <p className="text-sm">{humanEffectISS}</p>
            </div>
            {/* Scientific info card */}
            <div className="mt-4 bg-purple-900/60 rounded-xl p-4 border border-purple-700 shadow-md text-center text-purple-200">
              <h3 className="font-bold mb-2">🔬 Scientific Insight</h3>
              <p className="text-sm">{scientificInsightISS}</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 w-full md:w-1/3">
            <KpiCard
              min={issMin}
              max={issMax}
              mean={issMean}
              colorMin="bg-blue-900/60"
              colorMax="bg-purple-900/60"
              colorMean="bg-pink-900/60"
              iconMin="❄️"
              iconMax="☀️"
              iconMean="🌡️"
              descriptionMin="Lowest temp today, stable orbit."
              descriptionMax="Highest temp today, comfortable."
              descriptionMean="Average temp: ideal for crew."
            />
            <NextWeekKpi
              title="ISS Next Week"
              date="2025-10-11"
              value={issNextWeek}
              unit="°C"
              color="bg-purple-900/60"
              icon="🛰️"
              description="Mission control: perfect conditions ahead."
            />
          </div>
        </div>

        {/* ISS Humidity Chart */}
        <div className="bg-black/80 rounded-xl shadow-xl p-6 border border-purple-900">
          <ClimateComparator />
        </div>

        {/* Mars Temperature Chart (optionnel, tu peux l’enlever si tu veux que ISS) */}
        
      </div>
    </div>
  );
}