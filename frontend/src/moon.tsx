import React from "react";
import StarryBackground from "./components/StarryBackground";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

const moonSites = [
  { name: "Lunar Equator", lat: 0, lon: 23.5, tempDay: 120, tempNight: -130, radiation: 1.2, co2: 0 },
  { name: "North Pole", lat: 90, lon: 0, tempDay: -50, tempNight: -220, radiation: 1.5, co2: 0 },
  { name: "South Crater", lat: -75, lon: 45, tempDay: 10, tempNight: -250, radiation: 1.8, co2: 0 },
];

const getAverage = (key: keyof typeof moonSites[0]) =>
  +(moonSites.reduce((sum, site) => sum + site[key], 0) / moonSites.length).toFixed(2);

const KpiCard = ({ title, value, color, icon }: { title: string; value: string; color: string; icon: string }) => (
  <div className={`p-4 rounded-lg shadow-md flex flex-col items-center justify-center ${color} w-40`}>
    <span className="text-2xl">{icon}</span>
    <h3 className="font-semibold mt-2 text-center">{title}</h3>
    <p className="text-lg mt-1">{value}</p>
  </div>
);

const moonFacts = [
  {
    icon: "🌌",
    title: "No Atmosphere",
    desc: "The Moon has no atmosphere to protect from radiation or meteoroids, leaving the surface exposed to space hazards.",
  },
  {
    icon: "🌕",
    title: "Low Gravity",
    desc: "Surface gravity is only 1/6th of Earth's, which makes astronauts appear to bounce during moonwalks.",
  },
  {
    icon: "🌞❄",
    title: "Extreme Temperatures",
    desc: "Daytime can reach +127°C while nighttime plunges to -173°C, making survival impossible without protection.",
  },
  {
    icon: "💧",
    title: "Water Ice",
    desc: "Water ice is mostly found in permanently shadowed craters near the poles, offering a potential resource for future missions.",
  },
  {
    icon: "☄",
    title: "Origin",
    desc: "The Moon formed from a giant collision between Earth and a Mars-sized body billions of years ago.",
  },
  {
    icon: "🪨",
    title: "Regolith & Bedrock",
    desc: "The surface is covered by a layer of rubble called regolith, with larger fractured bedrock (megaregolith) underneath.",
  },
];

const tempData = {
  labels: moonSites.map(site => `${site.name} (${site.lat}°, ${site.lon}°)`),
  datasets: [
    {
      label: "Day Temp (°C)",
      data: moonSites.map(site => site.tempDay),
      backgroundColor: "rgba(168,139,250,0.7)", // violet-400
      borderColor: "rgba(168,139,250,1)",
    },
    {
      label: "Night Temp (°C)",
      data: moonSites.map(site => site.tempNight),
      backgroundColor: "rgba(59,130,246,0.7)", // blue-500
      borderColor: "rgba(59,130,246,1)",
    },
  ],
};

const radiationData = {
  labels: moonSites.map(site => `${site.name} (${site.lat}°, ${site.lon}°)`),
  datasets: [
    {
      label: "Radiation (rad)",
      data: moonSites.map(site => site.radiation),
      borderColor: "rgba(236,72,153,1)", // rose-500
      backgroundColor: "rgba(236,72,153,0.2)",
      tension: 0.3,
      fill: true,
    },
  ],
};

export default function Moon() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        className="absolute inset-0 w-full h-full object-cover"
        src="/moon-bg.mp4" // <-- mettre ta vidéo dans public
      />

      {/* Starry Background */}
      <StarryBackground />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto p-6 bg-black/80 rounded-2xl shadow-xl border border-blue-900 text-white flex flex-col gap-10">
        {/* Header / Storytelling */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            🌙 Exploring the Moon
          </h2>
          <p className="text-gray-200 max-w-3xl mx-auto">
            Earth's Moon records the history of our solar system through impact craters, ancient lava flows, and ice deposits.
            Conditions vary greatly by location: daytime temperatures can scorch at 120°C, nighttime can plummet to -250°C,
            and deadly radiation is constant. Human survival is impossible without protective suits and life support systems.
          </p>
          
          <p className="text-gray-400 text-sm">
            Image credit: NASA Visualization Technology Applications and Development (VTAD)
          </p>
        </div>

        {/* KPI Cards */}
        <div className="flex flex-wrap gap-4 justify-center">
          <KpiCard title="Avg Day Temp" value={`${getAverage("tempDay")}°C`} color="bg-purple-900/60 text-purple-200" icon="☀" />
          <KpiCard title="Avg Night Temp" value={`${getAverage("tempNight")}°C`} color="bg-blue-900/60 text-blue-200" icon="❄" />
          <KpiCard title="Avg Radiation" value={`${getAverage("radiation")} rad`} color="bg-pink-900/60 text-pink-200" icon="☢" />
          <KpiCard title="CO₂ Levels" value={`${getAverage("co2")} ppm`} color="bg-green-900/60 text-green-200" icon="🌬" />
          <KpiCard title="Human Survival" value="Impossible without suit" color="bg-purple-900/80 text-purple-100" icon="⚠" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black/70 p-4 rounded-lg shadow-md border border-purple-900">
            <h3 className="text-center font-semibold mb-2 text-purple-200">🌡 Lunar Temperatures</h3>
            <Bar data={tempData} options={{
              responsive: true,
              plugins: {
                legend: { position: "top", labels: { color: "#fff" } },
                title: { display: false }
              },
              scales: {
                x: { ticks: { color: "#c7d2fe" }, grid: { color: "rgba(139,92,246,0.10)" } },
                y: { ticks: { color: "#c7d2fe" }, grid: { color: "rgba(139,92,246,0.10)" } }
              }
            }} />
          </div>
          <div className="bg-black/70 p-4 rounded-lg shadow-md border border-pink-900">
            <h3 className="text-center font-semibold mb-2 text-pink-200">☢ Radiation Levels</h3>
            <Line data={radiationData} options={{
              responsive: true,
              plugins: {
                legend: { position: "top", labels: { color: "#fff" } },
                title: { display: false }
              },
              scales: {
                x: { ticks: { color: "#c7d2fe" }, grid: { color: "rgba(139,92,246,0.10)" } },
                y: { ticks: { color: "#c7d2fe" }, grid: { color: "rgba(139,92,246,0.10)" } }
              }
            }} />
          </div>
        </div>

        {/* Moon Facts as Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {moonFacts.map((fact, idx) => (
            <div
              key={idx}
              className="bg-black/70 p-4 rounded-xl shadow-md border border-purple-900 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{fact.icon}</span>
                <h4 className="font-semibold text-lg text-purple-200">{fact.title}</h4>
              </div>
              <p className="text-gray-200 text-sm">{fact.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}