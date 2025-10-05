import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

// Importation des images locales
import marsImg from './mars.jpg';
import moonImg from './moon.jpg';
import issImg from './iss.jpg';
import logo from './logo.png';

interface SpaceCardProps {
  imageUrl: string;
  title: string;
  onClick?: () => void;
  description: string;
  stats: string[];
}

export function StarryBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: { x: number; y: number; radius: number; opacity: number; speed: number }[] = [];
    const numStars = 400;

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.5,
        opacity: Math.random(),
        speed: Math.random() * 0.5 + 0.2
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        star.opacity += star.speed * 0.01;
        if (star.opacity > 1 || star.opacity < 0) {
          star.speed = -star.speed;
        }
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [activeButton, setActiveButton] = useState(location.pathname);

  useEffect(() => {
    setActiveButton(location.pathname);
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const NavButton = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <motion.button
      onClick={() => {
        setActiveButton(to);
        navigate(to);
        setIsMenuOpen(false);
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
        activeButton === to
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/50'
          : 'text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-gray-800 hover:to-gray-700'
      }`}
    >
      {children}
    </motion.button>
  );

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="bg-black/90 backdrop-blur-xl shadow-2xl fixed w-full top-0 z-50 border-b border-gray-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <motion.img
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="h-14 w-auto cursor-pointer drop-shadow-2xl"
              src={logo}
              alt="Logo"
              onClick={() => {
                setActiveButton('/');
                navigate('/');
              }}
            />
          </div>

          {/* Bouton du menu mobile */}
          <div className="absolute inset-y-0 right-0 flex items-center sm:hidden">
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative inline-flex items-center justify-center rounded-xl p-3 text-gray-400 hover:text-blue-500 bg-gray-900 hover:bg-gray-800 focus:outline-none"
              onClick={toggleMenu}
            >
              {isMenuOpen ? (
                <svg className="size-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="size-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </motion.button>
          </div>

          {/* Menu desktop */}
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
            <NavButton to="/">Home</NavButton>
            <NavButton to="/ai-summerizer">Quiz</NavButton>
            <NavButton to="/about">About</NavButton>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="sm:hidden bg-black/95 backdrop-blur-xl border-t border-gray-800"
        >
          <div className="flex flex-col items-center gap-3 px-4 py-4">
            <NavButton to="/">Home</NavButton>
            <NavButton to="/ai-summerizer">Quiz</NavButton>
            <NavButton to="/about">About</NavButton>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

function SpaceCard({ imageUrl, title, onClick, description, stats }: SpaceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, type: "spring" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative w-full max-w-sm cursor-pointer"
      onClick={onClick}
    >
      <motion.div
        whileHover={{ scale: 1.05, rotateY: 5 }}
        transition={{ duration: 0.3 }}
        className="relative rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl border-2 border-transparent hover:border-purple-500/50 transition-all duration-500"
      >
        {/* Image avec overlay gradient */}
        <div className="relative h-96 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
          <motion.img
            animate={{ scale: isHovered ? 1.15 : 1 }}
            transition={{ duration: 0.6 }}
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
          
          {/* Info overlay qui apparait au hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-20 flex flex-col justify-end p-6 bg-gradient-to-t from-black via-black/80 to-transparent"
          >
            <p className="text-gray-300 text-sm mb-4">{description}</p>
            <div className="space-y-1">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: isHovered ? 0 : -20, opacity: isHovered ? 1 : 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-blue-400">•</span>
                  <span className="text-xs text-gray-400">{stat}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.3), transparent 70%)',
          }}
        />
      </motion.div>

      {/* Title avec effet de brillance */}
      <motion.div
        animate={{ y: isHovered ? -5 : 0 }}
        className="mt-6 text-center"
      >
        <h3 className="text-4xl font-black text-white tracking-wider uppercase bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-2xl">
          {title}
        </h3>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: isHovered ? "100%" : "0%" }}
          transition={{ duration: 0.3 }}
          className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto mt-2 rounded-full"
        />
      </motion.div>
    </motion.div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);

  const cards: SpaceCardProps[] = [
    {
      imageUrl: issImg,
      title: "ISS",
      onClick: () => navigate('/iss'),
      description: "International Space Station orbiting Earth at 408km altitude",
      stats: [
        "Temperature: 18-26°C",
        "Altitude: 408 km",
        "Speed: 28,000 km/h"
      ]
    },
    {
      imageUrl: moonImg,
      title: "Moon",
      onClick: () => navigate('/moon'),
      description: "Earth's natural satellite with extreme temperature variations",
      stats: [
        "Day: +127°C",
        "Night: -173°C",
        "Distance: 384,400 km"
      ]
    },
    {
      imageUrl: marsImg,
      title: "Mars",
      onClick: () => navigate('/mars'),
      description: "The Red Planet with harsh atmospheric conditions",
      stats: [
        "Temp: -130°C to -26°C",
        "Atmosphere: 95% CO₂",
        "Distance: 225M km"
      ]
    }
  ];

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <StarryBackground />
      <Header />
      
      {/* Hero Section */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 pt-32 pb-12 px-4"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-7xl font-black text-center mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mt-20 leading-tight">
              Your Journey Beyond
              <br />
              <span className="text-5xl md:text-6xl">the Stars Begins Here</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl md:text-3xl text-center mb-12 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent font-medium"
          >
            🚀 Book Your Flight  🚀
          </motion.p>

          {/* Decorative elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center gap-4 mb-16"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-pink-500/30 border-t-pink-500 rounded-full"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Cards Section */}
      <div className="relative z-10 pb-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-black text-center mb-16 text-white"
          >
            Choose Your <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Destination</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center">
            {cards.map((card, index) => (
              <SpaceCard
                key={index}
                imageUrl={card.imageUrl}
                title={card.title}
                onClick={card.onClick}
                description={card.description}
                stats={card.stats}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 pb-20 px-4"
      >
        <div className="max-w-4xl mx-auto backdrop-blur-xl bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-pink-900/30 rounded-3xl p-8 border border-purple-500/30 text-center">
          <h3 className="text-3xl font-black mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Ready for Launch?
          </h3>
          <p className="text-gray-300 text-lg mb-6">
            Explore temperature data, climate conditions, and survival requirements for each destination
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl shadow-xl shadow-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/70 transition-all duration-300"
            onClick={() => navigate('/iss')}
          >
            Start Your Journey
          </motion.button>
        </div>
      </motion.div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-500/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, Math.random() * -200 - 100],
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