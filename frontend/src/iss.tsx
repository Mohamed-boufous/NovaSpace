import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ClimateComparator from "./ClimateComparator";
import TempISS from "./components/TempISS";
import TempMars from "./components/TempMars";
import KpiCard from "./components/KpiCard";
import NextWeekKpi from "./components/NextWeek.tsx";
import StarryBackground from "./components/StarryBackground";

export default function ISS() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15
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
    <div className="relative min-h-screen bg-black flex flex-col items-center justify-start overflow-hidden">
      {/* Video Background avec overlay */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          src="/ISS.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-transparent to-cyan-900/10" />
      </div>

      {/* Starry Background */}
      <StarryBackground />

      {/* Animated Title avec parallax effect */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring", damping: 10 }}
        className="relative z-10 mt-24 text-center px-4"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`
        }}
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
          <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 drop-shadow-2xl mb-3">
            🛰️ INTERNATIONAL SPACE STATION
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-xl md:text-2xl text-blue-200 font-light tracking-wide"
        >
          Orbiting Earth at 408 km • 18°C to 26°C Perfect Conditions
        </motion.p>
        
        {/* Decorative elements */}
        <div className="flex justify-center gap-4 mt-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full"
          />
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-12 p-6 md:p-8 mt-12 mb-16"
      >
        {/* ISS Section */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          {/* Temperature Chart Section */}
          <motion.div
            variants={itemVariants}
            className="flex-1 backdrop-blur-xl bg-gradient-to-br from-blue-900/30 via-black/60 to-cyan-900/30 rounded-3xl shadow-2xl p-6 md:p-8 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300"
          >
            <motion.h2
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-black mb-6 text-center bg-gradient-to-r from-blue-400 via-cyan-500 to-teal-500 bg-clip-text text-transparent"
            >
              🌍 ISS Temperature - Perfect Orbit
            </motion.h2>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <TempISS />
            </motion.div>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-center text-blue-300 text-lg font-medium"
            >
              🚀 The crew is enjoying stable conditions. Experiments are on track!
            </motion.p>

            {/* Human effects card avec hover effect */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="mt-6 backdrop-blur-md bg-gradient-to-br from-blue-900/70 to-indigo-900/70 rounded-2xl p-5 border border-blue-400/30 shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
            >
              <h3 className="font-black mb-3 text-lg flex items-center justify-center gap-2 text-blue-100">
                <span className="text-2xl">👩‍🚀</span> Human Comfort Insight
              </h3>
              <p className="text-sm leading-relaxed text-blue-200">{humanEffectISS}</p>
            </motion.div>

            {/* Scientific info card avec hover effect */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="mt-4 backdrop-blur-md bg-gradient-to-br from-purple-900/70 to-pink-900/70 rounded-2xl p-5 border border-purple-400/30 shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              <h3 className="font-black mb-3 text-lg flex items-center justify-center gap-2 text-purple-100">
                <span className="text-2xl">🔬</span> Scientific Insight
              </h3>
              <p className="text-sm leading-relaxed text-purple-200">{scientificInsightISS}</p>
            </motion.div>
          </motion.div>

          {/* KPI Cards Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-5 w-full lg:w-1/3"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <KpiCard
                min={issMin}
                max={issMax}
                mean={issMean}
                colorMin="bg-gradient-to-br from-blue-900/80 to-blue-700/80"
                colorMax="bg-gradient-to-br from-purple-900/80 to-purple-700/80"
                colorMean="bg-gradient-to-br from-pink-900/80 to-pink-700/80"
                iconMin="❄️"
                iconMax="☀️"
                iconMean="🌡️"
                descriptionMin="Lowest temperature: stable orbit"
                descriptionMax="Highest temperature: comfortable"
                descriptionMean="Average temperature: ideal for crew"
              />
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotateY: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <NextWeekKpi
                title="🛰️ ISS Next Week Forecast"
                date="2025-10-11"
                value={issNextWeek}
                unit="°C"
                color="bg-gradient-to-br from-cyan-900/80 via-blue-900/80 to-purple-900/80"
                icon="📡"
                description="✅ Mission Control: Perfect conditions ahead. All systems nominal!"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* ISS Climate Comparator */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.01 }}
          className="backdrop-blur-xl bg-gradient-to-br from-purple-900/30 via-black/60 to-pink-900/30 rounded-3xl shadow-2xl p-6 md:p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300"
        >
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-3xl font-black mb-6 text-center bg-gradient-to-r from-purple-400 via-pink-500 to-rose-500 bg-clip-text text-transparent"
          >
            📊 Climate Comparison Dashboard
          </motion.h2>
          <ClimateComparator />
        </motion.div>

        {/* Fun Facts Section */}
        <motion.div
          variants={itemVariants}
          className="backdrop-blur-xl bg-gradient-to-br from-blue-900/30 via-black/60 to-cyan-900/30 rounded-3xl shadow-2xl p-6 md:p-8 border border-blue-500/20"
        >
          <h3 className="text-2xl font-black mb-6 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            🌟 ISS Quick Facts
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: "🌍", title: "Altitude", value: "408 km above Earth" },
              { icon: "⚡", title: "Speed", value: "28,000 km/h" },
              { icon: "🔄", title: "Orbits per day", value: "~16 orbits" },
              { icon: "👥", title: "Crew capacity", value: "Up to 10 people" },
              { icon: "🔬", title: "Labs", value: "6 research facilities" },
              { icon: "⚙️", title: "Modules", value: "16 pressurized modules" },
            ].map((fact, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="backdrop-blur-md bg-gradient-to-br from-cyan-900/60 to-blue-900/60 rounded-2xl p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{fact.icon}</span>
                  <h4 className="font-bold text-cyan-100">{fact.title}</h4>
                </div>
                <p className="text-cyan-200 text-sm font-medium">{fact.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer Info Banner */}
        
      </motion.div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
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