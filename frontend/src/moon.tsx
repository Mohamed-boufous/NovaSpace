import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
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
  <motion.div
    whileHover={{ scale: 1.05, y: -5 }}
    whileTap={{ scale: 0.98 }}
    className={`p-5 rounded-2xl shadow-xl flex flex-col items-center justify-center ${color} w-44 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all duration-300`}
  >
    <motion.span
      animate={{ rotate: [0, 10, -10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="text-4xl"
    >
      {icon}
    </motion.span>
    <h3 className="font-bold mt-3 text-center text-sm uppercase tracking-wide">{title}</h3>
    <p className="text-2xl font-black mt-2">{value}</p>
  </motion.div>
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
  labels: moonSites.map(site => `${site.name}`),
  datasets: [
    {
      label: "Day Temp (°C)",
      data: moonSites.map(site => site.tempDay),
      backgroundColor: "rgba(168,139,250,0.8)",
      borderColor: "rgba(168,139,250,1)",
      borderWidth: 2,
    },
    {
      label: "Night Temp (°C)",
      data: moonSites.map(site => site.tempNight),
      backgroundColor: "rgba(59,130,246,0.8)",
      borderColor: "rgba(59,130,246,1)",
      borderWidth: 2,
    },
  ],
};

const radiationData = {
  labels: moonSites.map(site => `${site.name}`),
  datasets: [
    {
      label: "Radiation (rad)",
      data: moonSites.map(site => site.radiation),
      borderColor: "rgba(236,72,153,1)",
      backgroundColor: "rgba(236,72,153,0.3)",
      tension: 0.4,
      fill: true,
      borderWidth: 3,
      pointRadius: 5,
      pointHoverRadius: 8,
      pointBackgroundColor: "rgba(236,72,153,1)",
    },
  ],
};

export default function Moon() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100
      }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Video Background avec overlay */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          src="/moon-bg.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-transparent to-purple-900/10" />
      </div>

      {/* Starry Background */}
      <StarryBackground />

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10 w-full max-w-7xl mx-auto p-6 md:p-8 my-24"
      >
        {/* Animated Header */}
        <motion.div
          variants={itemVariants}
          className="text-center space-y-6 mb-12 backdrop-blur-xl bg-gradient-to-br from-blue-900/30 via-black/60 to-purple-900/30 rounded-3xl p-8 border border-blue-500/20 shadow-2xl"
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              🌙 EXPLORING THE MOON
            </h2>
          </motion.div>
          
          <p className="text-gray-200 max-w-3xl mx-auto text-lg leading-relaxed">
            Earth's Moon records the history of our solar system through impact craters, ancient lava flows, and ice deposits.
            Conditions vary greatly by location: daytime temperatures can scorch at 120°C, nighttime can plummet to -250°C,
            and deadly radiation is constant. Human survival is impossible without protective suits and life support systems.
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center gap-3 mt-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full"
            />
          </motion.div>

          <p className="text-gray-400 text-sm italic">
            Image credit: NASA Visualization Technology Applications and Development (VTAD)
          </p>
        </motion.div>

        {/* KPI Cards Grid */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <KpiCard title="Avg Day Temp" value={`${getAverage("tempDay")}°C`} color="bg-gradient-to-br from-purple-900/70 to-purple-700/70 text-purple-100" icon="☀️" />
          <KpiCard title="Avg Night Temp" value={`${getAverage("tempNight")}°C`} color="bg-gradient-to-br from-blue-900/70 to-blue-700/70 text-blue-100" icon="❄️" />
          <KpiCard title="Avg Radiation" value={`${getAverage("radiation")} rad`} color="bg-gradient-to-br from-pink-900/70 to-pink-700/70 text-pink-100" icon="☢️" />
          <KpiCard title="CO₂ Levels" value={`${getAverage("co2")} ppm`} color="bg-gradient-to-br from-green-900/70 to-green-700/70 text-green-100" icon="🌬️" />
          <KpiCard title="Human Survival" value="Impossible" color="bg-gradient-to-br from-red-900/70 to-red-700/70 text-red-100" icon="⚠️" />
        </motion.div>

        {/* Charts Section */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="backdrop-blur-xl bg-gradient-to-br from-purple-900/40 via-black/60 to-indigo-900/40 p-6 rounded-3xl shadow-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300"
          >
            <h3 className="text-center font-black text-2xl mb-4 text-purple-200 flex items-center justify-center gap-2">
              🌡️ Lunar Temperatures
            </h3>
            <Bar data={tempData} options={{
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: { 
                  position: "top", 
                  labels: { 
                    color: "#fff",
                    font: { size: 14, weight: "bold" },
                    padding: 15
                  } 
                },
                title: { display: false },
                tooltip: {
                  backgroundColor: "rgba(0,0,0,0.8)",
                  padding: 12,
                  titleFont: { size: 14, weight: "bold" },
                  bodyFont: { size: 13 }
                }
              },
              scales: {
                x: { 
                  ticks: { color: "#c7d2fe", font: { size: 12 } }, 
                  grid: { color: "rgba(139,92,246,0.15)" } 
                },
                y: { 
                  ticks: { color: "#c7d2fe", font: { size: 12 } }, 
                  grid: { color: "rgba(139,92,246,0.15)" } 
                }
              }
            }} />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="backdrop-blur-xl bg-gradient-to-br from-pink-900/40 via-black/60 to-rose-900/40 p-6 rounded-3xl shadow-2xl border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300"
          >
            <h3 className="text-center font-black text-2xl mb-4 text-pink-200 flex items-center justify-center gap-2">
              ☢️ Radiation Levels
            </h3>
            <Line data={radiationData} options={{
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: { 
                  position: "top", 
                  labels: { 
                    color: "#fff",
                    font: { size: 14, weight: "bold" },
                    padding: 15
                  } 
                },
                title: { display: false },
                tooltip: {
                  backgroundColor: "rgba(0,0,0,0.8)",
                  padding: 12,
                  titleFont: { size: 14, weight: "bold" },
                  bodyFont: { size: 13 }
                }
              },
              scales: {
                x: { 
                  ticks: { color: "#c7d2fe", font: { size: 12 } }, 
                  grid: { color: "rgba(139,92,246,0.15)" } 
                },
                y: { 
                  ticks: { color: "#c7d2fe", font: { size: 12 } }, 
                  grid: { color: "rgba(139,92,246,0.15)" } 
                }
              }
            }} />
          </motion.div>
        </motion.div>

        {/* Moon Facts Cards */}
        <motion.div
          variants={itemVariants}
          className="space-y-4 mb-8"
        >
          <h3 className="text-center text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-8">
            🌌 Fascinating Moon Facts
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {moonFacts.map((fact, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="backdrop-blur-xl bg-gradient-to-br from-purple-900/40 via-black/60 to-blue-900/40 p-6 rounded-2xl shadow-xl border border-purple-500/20 hover:border-purple-500/40 hover:shadow-purple-500/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <motion.span
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl"
                  >
                    {fact.icon}
                  </motion.span>
                  <h4 className="font-black text-xl text-purple-100">{fact.title}</h4>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{fact.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer Banner */}
        
      </motion.div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/40 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * -100 - 100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}