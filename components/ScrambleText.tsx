'use client';
import { useState, useEffect } from 'react';

const CHARS = '0123456789∑∫π∞∆θ√≈≠≤≥+×÷-';

export default function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let iteration = 0;
    let interval: ReturnType<typeof setInterval> | null = null;

    interval = setInterval(() => {
      setDisplayText((text.split('')).map((letter, index) => {
        if(index < iteration) {
          return text[index];
        }
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }).join(''));
      
      if(iteration >= text.length && interval){
        clearInterval(interval);
      }
      
      iteration += 1 / 3;
    }, 40);

    return () => { if(interval) clearInterval(interval); };
  }, [text]);

  return <span className={className}>{displayText}</span>;
}
