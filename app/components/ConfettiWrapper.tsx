'use client';

import { useEffect, useState, useRef } from 'react';
import Confetti from 'react-confetti';

// Hoisted constant to avoid recreation on every render (rendering-hoist-jsx)
const CONFETTI_COLORS = [
  '#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5',
  '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50',
  '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722',
];

const CONFETTI_CONFIG = {
  numberOfPieces: 150,
  friction: 0.95,
  wind: 0,
  gravity: 0.8,
  initialVelocityX: { min: -5, max: 5 },
  initialVelocityY: { min: -30, max: -10 },
  colors: CONFETTI_COLORS,
};

export default function ConfettiWrapper() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const animationFrameRef = useRef<number>();

  // Use useEffect for browser-only API access (client-event-listeners)
  useEffect(() => {
    // Trigger confetti on page load
    setShowConfetti(true);
    // Stop confetti after 5 seconds
    const timer = setTimeout(() => setShowConfetti(false), 5000);

    // Set dimensions after hydration to avoid mismatch (rendering-hydration-no-flicker)
    const updateDimensions = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateDimensions);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  if (!showConfetti || dimensions.width === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <Confetti
        width={dimensions.width}
        height={dimensions.height}
        {...CONFETTI_CONFIG}
      />
    </div>
  );
}