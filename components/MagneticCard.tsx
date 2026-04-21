'use client';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'motion/react';
import { useRef } from 'react';

export default function MagneticCard({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  
  // Normalized coordinates for 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Raw pixel coordinates for the spotlight effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20, mass: 0.5 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20, mass: 0.5 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Raw coordinates relative to the card
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;
    
    mouseX.set(clientX);
    mouseY.set(clientY);
    
    // Normalize values between -0.5 and 0.5 for the tilt
    const xPct = (clientX / width) - 0.5;
    const yPct = (clientY / height) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ perspective: 1000 }} className="w-full h-full">
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ 
          rotateX, 
          rotateY,
          transformStyle: "preserve-3d" 
        }}
        whileHover={{ scale: 1.05, zIndex: 50 }}
        className="relative flex flex-col items-center text-center p-8 bg-white/5 backdrop-blur-md glass-border hover:bg-white/10 group w-full h-full transition-all duration-500 overflow-hidden"
      >
        {/* Dynamic Interactive Spotlight */}
        <motion.div 
          className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(186, 230, 253, 0.15), transparent 80%)`
          }}
        />
        
        <div 
          className="relative z-10 w-full flex flex-col items-center gap-4"
          style={{ transform: "translateZ(30px)" }}
        >
          {children}
        </div>
        
        {/* Constellation Nodes */}
        <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-sky-200 opacity-0 group-hover:opacity-100 animate-pulse transition-opacity shadow-[0_0_8px_#bae6fd]" style={{ transform: "translateZ(20px)" }} />
        <div className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-white opacity-0 group-hover:opacity-100 animate-pulse transition-opacity shadow-[0_0_8px_#fff]" style={{ transform: "translateZ(20px)" }} />
      </motion.a>
    </motion.div>
  );
}
