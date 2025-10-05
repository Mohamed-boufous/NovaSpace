import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // Ajouté

// Importation des images locales
import marsImg from './mars.jpg';
import moonImg from './moon.jpg';
import issImg from './iss.jpg';
import logo from './logo.png';

interface SpaceCardProps {
  imageUrl: string;
  title: string;
  onClick?: () => void; // Ajouté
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
    const numStars = 300;

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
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
  const [activeButton, setActiveButton] = useState('/');
  const navigate = useNavigate(); // Ajouté

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const NavButton = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <button
      onClick={() => {
        setActiveButton(to);
        navigate(to); // Ajouté
      }}
      className={`px-4 py-2 rounded-lg transition-all duration-300 ${
        activeButton === to
          ? 'bg-blue-600 text-white'
          : 'text-gray-300 hover:text-white hover:bg-gray-800'
      }`}
    >
      {children}
    </button>
  );

  return (
    <nav className="bg-black shadow-lg fixed w-full top-0 z-50">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 w-[20%]">
            <motion.img
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="h-12 w-auto cursor-pointer"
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
              className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:text-blue-500 focus:outline-none"
              onClick={toggleMenu}
            >
              {isMenuOpen ? (
                <svg className="size-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="size-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </motion.button>
          </div>

          {/* Menu desktop */}
          <div className="hidden sm:ml-6 sm:block w-[80%]">
            <div className="flex justify-center items-center space-x-6">
              <NavButton to="/">Home</NavButton>
              <NavButton to="/ai-summerizer">Quiz</NavButton>
              <NavButton to="/about">About</NavButton>
            </div>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="sm:hidden bg-black"
        >
          <div className="flex flex-col items-center gap-2 px-4 pb-3 pt-2">
            <NavButton to="/">Home</NavButton>
            <NavButton to="/ai-summerizer">AI Summerizer</NavButton>
            <NavButton to="/about">About</NavButton>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

function SpaceCard({ imageUrl, title, onClick }: SpaceCardProps) {
  return (
    <div className="group relative w-full max-w-sm cursor-pointer" onClick={onClick}>
      <div className="relative  rounded-2xl shadow-2xl transition-all duration-500 hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 z-10"></div>
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="mt-6 text-center">
        <h3 className="text-3xl font-bold text-white tracking-wider uppercase bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          {title}
        </h3>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();

  const cards: SpaceCardProps[] = [
    {
      imageUrl: issImg,
      title: "ISS",
      onClick: () => navigate('/iss')
    },
    {
      imageUrl: moonImg,
      title: "Moon",
      onClick: () => navigate('/moon')
    },
    {
      imageUrl: marsImg,
      title: "Mars",
      onClick: () => navigate('/mars')
    }
  ];

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <StarryBackground />
      <Header />
      
      <div className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mt-16">
            Your journey beyond the stars begins here.
          </h1>
          <p className="text-3xl text-center mb-32 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent font-medium">
           🚀 Book your flight here 🚀 
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center">
            {cards.map((card, index) => (
              <SpaceCard
                key={index}
                imageUrl={card.imageUrl}
                title={card.title}
                onClick={card.onClick}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}