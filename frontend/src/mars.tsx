import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PressionMars from "./pressionMars";
import TempMars from "./components/TempMars";
import KpiCard from "./components/KpiCard";
import NextWeekKpi from "./components/NextWeek.tsx";
import StarryBackground from "./components/StarryBackground";

export default function Mars() {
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
  const humanEffectMars = `Mars temperatures are extreme: -72°C to -26°C. 
  Humans would need specialized suits, and prolonged exposure could cause hypothermia, frostbite, or cognitive impairment. 🥶`;

  const scientificInsightMars = `Scientific insight: Understanding these temperature extremes is crucial for 
  habitat insulation, rover operation planning, and designing thermal protection for astronauts. 
  Mars can swing from -70°C at night to -26°C during the day, requiring careful timing of EVA (Extra-Vehicular Activities).`;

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
    <div className="relative min-h-screen flex flex-col items-center justify-start bg-black overflow-hidden">
      {/* Video Background avec overlay gradient */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          src="/mars-bg.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 via-transparent to-orange-900/20" />
      </div>

      {/* Starry Background */}
      <StarryBackground />

      {/* Animated Title avec parallax effect */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring", damping: 10 }}
        className="relative z-10 mt-24 text-center"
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
          <h1 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 drop-shadow-2xl mb-3">
            🔴 MARS EXPLORATION
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-xl md:text-2xl text-red-200 font-light tracking-wide"
        >
          The Red Planet Awaits • -130°C to -26°C
        </motion.p>
        
        {/* Decorative elements */}
        <div className="flex justify-center gap-4 mt-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-red-500/30 border-t-red-500 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full"
          />
        </div>
      </motion.div>

      {/* Main Content avec glass morphism */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10 mt-12 mb-16 w-full max-w-7xl mx-auto flex flex-col gap-8 p-6 md:p-8"
      >
        {/* Pressure Card avec animation */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          className="backdrop-blur-xl bg-gradient-to-br from-red-900/30 via-black/60 to-orange-900/30 rounded-3xl shadow-2xl p-6 border border-red-500/20 hover:border-red-500/40 transition-all duration-300"
        >
          <PressionMars />
        </motion.div>

        {/* Main Grid Layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          {/* Temperature Chart Section */}
          <motion.div
            variants={itemVariants}
            className="flex-1 backdrop-blur-xl bg-gradient-to-br from-purple-900/30 via-black/60 to-pink-900/30 rounded-3xl shadow-2xl p-6 md:p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300"
          >
            <motion.h2
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-black mb-6 text-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
            >
              🌡️ Mars Temperature Forecast
            </motion.h2>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <TempMars />
            </motion.div>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-center text-purple-300 text-lg font-medium"
            >
              ❄️ Mars is unforgiving. Only the hardiest equipment survives
            </motion.p>

            {/* Human effects card avec hover effect */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="mt-6 backdrop-blur-md bg-gradient-to-br from-purple-900/70 to-indigo-900/70 rounded-2xl p-5 border border-purple-400/30 shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
            >
              <h3 className="font-black mb-3 text-lg flex items-center justify-center gap-2 text-purple-100">
                <span className="text-2xl">👨‍🚀</span> Human Survival Insight
              </h3>
              <p className="text-sm leading-relaxed text-purple-200">{humanEffectMars}</p>
            </motion.div>

            {/* Scientific info card avec hover effect */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="mt-4 backdrop-blur-md bg-gradient-to-br from-blue-900/70 to-cyan-900/70 rounded-2xl p-5 border border-blue-400/30 shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
            >
              <h3 className="font-black mb-3 text-lg flex items-center justify-center gap-2 text-blue-100">
                <span className="text-2xl">🔬</span> Scientific Insight
              </h3>
              <p className="text-sm leading-relaxed text-blue-200">{scientificInsightMars}</p>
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
                min={marsMin} 
                max={marsMax} 
                mean={marsMean} 
                colorMin="bg-gradient-to-br from-blue-900/80 to-blue-700/80" 
                colorMax="bg-gradient-to-br from-pink-900/80 to-red-700/80" 
                colorMean="bg-gradient-to-br from-purple-900/80 to-indigo-700/80"
                iconMin="❄️" 
                iconMax="🔥" 
                iconMean="⚠️"
                descriptionMin="Extreme cold: machinery at risk"
                descriptionMax="Still freezing at peak temperature"
                descriptionMean="Average: harsh across entire surface"
              />
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, rotateY: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <NextWeekKpi 
                title="🚨 Mars Next Week Alert"
                date="2025-10-11"
                value={marsNextWeek}
                unit="°C"
                color="bg-gradient-to-br from-red-900/80 via-orange-900/80 to-yellow-900/80"
                icon="🥶"
                description="⚠️ Mission Control Alert: Extreme cold ahead! Advanced thermal protection required!"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Footer Info Banner */}
        
      </motion.div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-orange-500/30 rounded-full"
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