import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Panjara o'lchami (ustun va qatorlar)
  const rows = 15;
  const cols = 25;

  useEffect(() => {
    const handleMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-black flex items-center justify-center overflow-hidden cursor-none">
      {/* Maxsus kursor */}
      <div 
        className="fixed w-8 h-8 border border-white rounded-full pointer-events-none z-50 transition-transform duration-100 ease-out"
        style={{ left: mouse.x - 16, top: mouse.y - 16 }}
      />

      <div 
        className="grid gap-4" 
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      >
        {[...Array(rows * cols)].map((_, i) => (
          <Node key={i} mouse={mouse} />
        ))}
      </div>

      <div className="fixed bottom-10 text-white/1