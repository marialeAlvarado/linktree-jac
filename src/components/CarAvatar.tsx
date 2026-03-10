import { useState, useMemo, useEffect } from 'react';
import atvImage from '../assets/atv.webp';

const CarAvatar = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let frameId: number;
    let startTime = Date.now();

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000; 


      const autoX = Math.sin(elapsed * 0.8) * 15; 
      const autoY = Math.cos(elapsed * 0.6) * 10; 

      setRotate({ x: autoX, y: autoY });

      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(frameId);
  }, []);

  const particles = useMemo(() =>
    [...Array(12)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
    })), []);

  return (
    <div
      className="w-full h-80 flex items-center justify-center relative group overflow-visible"
      style={{ perspective: "1200px" }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-visible">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute bg-blue-400 rounded-full mix-blend-screen animate-pulse opacity-20 group-hover:opacity-60 transition-opacity duration-1000"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              boxShadow: `0 0 ${p.size * 4}px rgba(96, 165, 250, 0.8)`,
              transform: `translateZ(${p.size * 40}px) translate(${rotate.x * -0.3}px, ${rotate.y * 0.3}px)`,
              transition: 'transform 0.1s linear'
            }}
          />
        ))}
      </div>

      <div
        className="absolute bottom-10 w-56 h-4 bg-black/70 blur-2xl rounded-full"
        style={{
          transform: `translateX(${rotate.x * 0.8}px) scale(${1 + Math.abs(rotate.y) * 0.02})`,
          transition: 'transform 0.1s linear'
        }}
      />

      <div
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotate.y}deg) rotateY(${rotate.x}deg)`,
          transition: 'transform 0.1s linear' 
        }}
      >
        <img
          src={atvImage}
          alt="JAC ATV"
          className="w-72 md:w-96 object-contain z-10 relative drop-shadow-[0_40px_60px_rgba(0,0,0,0.8)]"
          style={{ transform: "translateZ(80px)" }}
        />
      </div>
    </div>
  );
};

export default CarAvatar;