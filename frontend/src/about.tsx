import { motion, useScroll, useTransform } from "framer-motion";
import { FaRocket, FaStar } from "react-icons/fa";
import { GiPlanetCore } from "react-icons/gi";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 300 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.5,
      o: Math.random(),
      s: Math.random() * 0.5,
    }));

    const draw = () => {
      if (!ctx) return;
      ctx.fillStyle = "rgba(0, 0, 20, 0.2)";
      ctx.fillRect(0, 0, width, height);

      for (const star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.o})`;
        ctx.fill();
        star.y += star.s;
        if (star.y > height) {
          star.y = 0;
          star.x = Math.random() * width;
        }
      }
      requestAnimationFrame(draw);
    };

    draw();
    
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 bg-gradient-to-b from-black via-gray-900 to-black"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

function About() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden flex flex-col items-center justify-start">
      {/* Animated star background */}
      <StarfieldBackground />

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10 w-full max-w-6xl px-6 py-24 mt-16 space-y-16"
      >
        {/* Hero Title */}
        <motion.div
          variants={itemVariants}
          style={{ opacity }}
          className="text-center"
        >
          <motion.h1
            className="text-6xl md:text-7xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-500 to-purple-500 drop-shadow-2xl"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <FaRocket className="inline-block text-red-400 mr-4 mb-2" />
            About NASA
          </motion.h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-1 bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 mx-auto rounded-full"
          />
        </motion.div>

        {/* NASA Section */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02, y: -5 }}
          className="backdrop-blur-xl bg-gradient-to-br from-gray-900/60 via-black/70 to-gray-900/60 border border-gray-700/50 p-8 md:p-10 rounded-3xl shadow-2xl hover:shadow-red-500/20 transition-all duration-500"
        >
          <div className="space-y-6">
            <p className="text-xl leading-relaxed text-gray-200">
              NASA — the National Aeronautics and Space Administration — is where humanity dares to dream beyond the
              stars. Since 1958, it has turned imagination into discovery, from the first steps on the Moon to the
              exploration of Mars and faraway galaxies.
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-px bg-gradient-to-r from-transparent via-pink-500 to-transparent"
            />
            <p className="text-xl leading-relaxed text-gray-200">
              More than a space agency, NASA is a symbol of curiosity, courage, and the endless pursuit of the unknown —
              the very spirit that inspires <span className="text-pink-400 font-black text-2xl">NovaSpace</span>.
            </p>
          </div>
        </motion.div>

        {/* Who We Are */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02, y: -5 }}
          className="backdrop-blur-xl bg-gradient-to-br from-blue-900/30 via-black/70 to-cyan-900/30 border border-blue-500/30 p-8 md:p-10 rounded-3xl shadow-2xl hover:shadow-blue-500/30 transition-all duration-500"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-black mb-6 flex items-center justify-center gap-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"
            whileHover={{ scale: 1.05 }}
          >
            <GiPlanetCore className="text-blue-400 text-5xl" /> Who We Are
          </motion.h2>
          
          <div className="space-y-6">
            <p className="text-xl leading-relaxed text-gray-200">
              We are <span className="text-pink-400 font-black text-2xl">NovaSpace</span> — a new generation of dreamers ready
              to cross the line between reality and infinity. We turn space exploration into a living experience — one you
              can book, feel, and remember.
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            />
            <p className="text-xl leading-relaxed text-gray-200">
              Inspired by NASA's pioneering vision, we open the door to the cosmos: each planet you choose becomes a
              journey through time, evolution, and wonder.
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
            />
            <p className="text-xl leading-relaxed text-gray-200 font-medium">
              At NovaSpace, curiosity is your passport, and the universe — your next destination.
              <br />
              <span className="text-2xl text-cyan-400 font-black">Between the dream and infinity, there's just one ticket.</span>
            </p>
          </div>
        </motion.div>

        {/* About the Name */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02, y: -5 }}
          className="backdrop-blur-xl bg-gradient-to-br from-yellow-900/30 via-black/70 to-orange-900/30 border border-yellow-400/30 p-8 md:p-10 rounded-3xl shadow-2xl hover:shadow-yellow-500/30 transition-all duration-500"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-black mb-6 flex items-center justify-center gap-3 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400"
            whileHover={{ scale: 1.05 }}
          >
            <FaStar className="text-yellow-400 text-5xl" /> About the Name
          </motion.h2>
          
          <div className="space-y-6">
            <p className="text-xl leading-relaxed text-gray-200">
              NovaSpace takes its name from "<span className="text-yellow-400 font-black text-2xl">Nova</span>" — a star reborn
              in a burst of light. It embodies renewal, discovery, and limitless energy — a reminder that even in the
              vastness of space, creation never ends.
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent"
            />
            <p className="text-xl leading-relaxed text-gray-200">
              Every journey with <span className="text-pink-400 font-black text-2xl">NovaSpace</span> is a new light in motion —
              every traveler a star, every destination a new beginning.
            </p>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { number: "3", label: "Destinations", icon: "🌍" },
            { number: "∞", label: "Possibilities", icon: "✨" },
            { number: "100%", label: "Wonder", icon: "🚀" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="backdrop-blur-xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 p-6 rounded-2xl shadow-xl text-center hover:shadow-purple-500/40 transition-all duration-300"
            >
              <div className="text-5xl mb-3">{stat.icon}</div>
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300 font-semibold text-lg">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote & CTA */}
        <motion.div
          variants={itemVariants}
          className="text-center space-y-8 backdrop-blur-xl bg-gradient-to-br from-pink-900/30 via-purple-900/30 to-blue-900/30 border border-pink-500/30 p-10 md:p-12 rounded-3xl shadow-2xl"
        >
          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="italic text-2xl md:text-3xl text-gray-200 font-light leading-relaxed"
          >
            "The stars are closer than you think — all you need is the courage to book your ticket."
          </motion.blockquote>

          <motion.button
            whileHover={{
              scale: 1.08,
              boxShadow: "0px 0px 30px rgba(236, 72, 153, 0.6)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="px-10 py-4 bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 rounded-full font-black text-xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Book Your Ticket Now →
          </motion.button>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-sm"
          >
            Your universe awaits. Start your journey today.
          </motion.p>
        </motion.div>

        {/* Footer decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 pt-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-4 border-pink-500/30 border-t-pink-500 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-4 border-purple-500/30 border-t-purple-500 rounded-full"
          />
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-pink-500/40 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * -150 - 100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default About;