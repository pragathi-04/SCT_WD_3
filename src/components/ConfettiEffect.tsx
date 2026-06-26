import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  shape: 'circle' | 'square' | 'triangle';
  angle: number;
  rotationSpeed: number;
  fallSpeed: number;
}

const COLORS = [
  '#f43f5e', '#ec4899', '#d946ef', '#a855f7', '#8b5cf6', 
  '#6366f1', '#3b82f6', '#0ea5e9', '#06b6d4', '#14b8a6', 
  '#10b981', '#22c55e', '#84cc16', '#eab308', '#f97316'
];

export const ConfettiEffect: React.FC<{ active: boolean }> = ({ active }) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (!active) {
      setPieces([]);
      return;
    }

    const newPieces: ConfettiPiece[] = Array.from({ length: 80 }).map((_, id) => {
      const x = Math.random() * 100; // Percentage of screen width
      const y = -10 - Math.random() * 20; // Float above viewport
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const size = 6 + Math.random() * 12;
      const shapes: ('circle' | 'square' | 'triangle')[] = ['circle', 'square', 'triangle'];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const angle = Math.random() * 360;
      const rotationSpeed = 180 + Math.random() * 360;
      const fallSpeed = 3 + Math.random() * 4;

      return {
        id, x, y, color, size, shape, angle, rotationSpeed, fallSpeed
      };
    });

    setPieces(newPieces);

    // Keep regenerating or fade out
    const timer = setTimeout(() => {
      setPieces([]);
    }, 6000);

    return () => clearTimeout(timer);
  }, [active]);

  if (!active || pieces.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p) => {
        const shapeStyle: React.CSSProperties = {
          width: p.size,
          height: p.size,
          backgroundColor: p.shape !== 'triangle' ? p.color : 'transparent',
          borderRadius: p.shape === 'circle' ? '50%' : '0%',
          borderLeft: p.shape === 'triangle' ? `${p.size / 2}px solid transparent` : '',
          borderRight: p.shape === 'triangle' ? `${p.size / 2}px solid transparent` : '',
          borderBottom: p.shape === 'triangle' ? `${p.size}px solid ${p.color}` : '',
        };

        return (
          <motion.div
            key={p.id}
            initial={{ 
              x: `${p.x}vw`, 
              y: `${p.y}vh`, 
              rotate: p.angle,
              opacity: 1 
            }}
            animate={{
              y: '105vh',
              rotate: p.angle + p.rotationSpeed * 2.5,
              x: `${p.x + (Math.sin(p.id) * 6)}vw`,
              opacity: [1, 1, 0.8, 0]
            }}
            transition={{
              duration: p.fallSpeed,
              ease: 'linear',
              repeat: 0,
            }}
            style={shapeStyle}
            className="absolute"
          />
        );
      })}
    </div>
  );
};
