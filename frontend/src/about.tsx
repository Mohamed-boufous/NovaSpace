import { motion } from "framer-motion";
import { FaRocket, FaStar } from "react-icons/fa";
import { GiPlanetCore } from "react-icons/gi";
import { useEffect, useRef } from "react";

function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2,
      o: Math.random(),
      s: Math.random() * 0.4,
    }));

    const draw = () => {
      if (!ctx) return;
      ctx.fillStyle = "rgba(0, 0, 20, 0.25)";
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
    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 bg-black"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

function About() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden flex flex-col items-center justify-center">
      {/* 🌌 Animated star background */}
      <StarfieldBackground />

      {/* ✨ Main content */}
      <div className="relative z-10 w-full max-w-5xl px-6 py-20 text-center space-y-12">
        {/* NASA Section */}
        <motion.h1
          className="text-5xl font-extrabold flex items-center justify-center gap-3 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-500 to-purple-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <FaRocket className="text-red-400" /> About NASA
        </motion.h1>

        <motion.div
          className="bg-gray-900/40 border border-gray-700/40 p-8 rounded-2xl shadow-lg backdrop-blur-md hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition duration-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <p className="text-lg leading-relaxed text-gray-200">
            NASA — the National Aeronautics and Space Administration — is where humanity dares to dream beyond the
            stars. Since 1958, it has turned imagination into discovery, from the first steps on the Moon to the
            exploration of Mars and faraway galaxies.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-200">
            More than a space agency, NASA is a symbol of curiosity, courage, and the endless pursuit of the unknown —
            the very spirit that inspires <span className="text-pink-400 font-semibold">NovaSpace</span>.
          </p>
        </motion.div>

        {/* Who We Are */}
        <motion.div
          className="bg-gray-900/50 border border-blue-500/20 p-8 rounded-2xl shadow-lg backdrop-blur-md space-y-4 hover:shadow-[0_0_30px_rgba(0,120,255,0.3)] transition duration-500"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <h2 className="text-3xl font-bold flex items-center justify-center gap-3 text-blue-400">
            <GiPlanetCore className="text-blue-400" /> Who We Are
          </h2>
          <p className="text-lg leading-relaxed text-gray-200">
            We are <span className="text-pink-400 font-semibold">NovaSpace</span> — a new generation of dreamers ready
            to cross the line between reality and infinity. We turn space exploration into a living experience — one you
            can book, feel, and remember.
          </p>
          <p className="text-lg leading-relaxed text-gray-200">
            Inspired by NASA’s pioneering vision, we open the door to the cosmos: each planet you choose becomes a
            journey through time, evolution, and wonder.
          </p>
          <p className="text-lg leading-relaxed text-gray-200">
            At NovaSpace, curiosity is your passport, and the universe — your next destination.
            <br />
            Between the dream and infinity, there’s just one ticket.
          </p>
        </motion.div>

        {/* About the Name */}
        <motion.div
          className="bg-gray-900/60 border border-yellow-400/30 p-8 rounded-2xl shadow-lg backdrop-blur-md space-y-4 hover:shadow-[0_0_25px_rgba(255,220,80,0.3)] transition duration-500"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          <h2 className="text-3xl font-bold flex items-center justify-center gap-3 text-yellow-400">
            <FaStar /> About the Name
          </h2>
          <p className="text-lg leading-relaxed text-gray-200">
            NovaSpace takes its name from “<span className="text-yellow-400 font-semibold">Nova</span>” — a star reborn
            in a burst of light. It embodies renewal, discovery, and limitless energy — a reminder that even in the
            vastness of space, creation never ends.
          </p>
          <p className="text-lg leading-relaxed text-gray-200">
            Every journey with <span className="text-pink-400 font-semibold">NovaSpace</span> is a new light in motion —
            every traveler a star, every destination a new beginning.
          </p>
        </motion.div>

        {/* Quote & Button */}
        <motion.div
          className="text-center mt-10 space-y-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <blockquote className="italic text-2xl text-gray-300">
            “The stars are closer than you think — all you need is the courage to book your ticket.”
          </blockquote>

          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 20px rgba(255,255,255,0.4)",
            }}
            className="mt-4 px-8 py-3 bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 rounded-full font-semibold hover:opacity-90 transition"
          >
            → Book your ticket now. Your universe awaits.
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}

export default About;