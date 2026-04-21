'use client';

import { Phone, Users, Youtube, Infinity as InfinityIcon, Atom, Telescope, Orbit } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import CustomCursor from '@/components/CustomCursor';
import MagneticCard from '@/components/MagneticCard';
import ScrambleText from '@/components/ScrambleText';
import { ScrollReveal } from '@/components/ScrollReveal';

export default function Portfolio() {
  return (
    <>
      <CustomCursor />
      <ParticleBackground />
      
      {/* Deep Space Backgrounds */}
      <div className="fixed inset-0 cosmic-grid pointer-events-none z-0 opacity-40 mix-blend-screen" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,#0c1a3b,transparent_50%)] pointer-events-none z-0" />
      
      <main className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center pt-32 pb-32 px-6 overflow-hidden min-h-screen">
        
        {/* --- Hero Section --- */}
        <ScrollReveal className="flex flex-col items-center text-center mb-28 w-full z-10">
          <div className="relative mb-12 group">
            <div className="absolute -inset-4 bg-sky-500/20 blur-3xl rounded-full animate-[pulse_4s_ease-in-out_infinite]" />
            
            <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden rounded-full border border-sky-300/30 bg-[#030014] flex items-center justify-center p-1 shadow-[0_0_40px_rgba(56,189,248,0.2)] z-10 backdrop-blur-xl">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img 
                 src="https://i.postimg.cc/nVg4Fq3R/Whats-App-Image-2026-01-05-at-08-20-43-c113e2d2.jpg" 
                 alt="Eng. Shehab Elebady" 
                 className="w-full h-full object-cover object-[center_top] rounded-full filter contrast-[1.1] grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
               />
               <div className="absolute inset-0 bg-sky-500/10 mix-blend-color z-20 pointer-events-none rounded-full" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight star-glow flex justify-center uppercase flex-wrap text-white mb-6 font-['Space_Grotesk'] leading-snug">
            <ScrambleText text="ENG. SHEHAB ELEBADY" />
          </h1>
          
          <h2 className="text-xl md:text-2xl text-sky-200/90 font-medium mb-8 tracking-[0.2em] uppercase font-['JetBrains_Mono']">
            Computer Eng ✦ Math Educator
          </h2>
          
          <div className="bg-white/5 backdrop-blur-lg border border-sky-200/20 px-8 py-3 mt-4 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.1)]">
            <div className="text-lg md:text-xl text-sky-100 font-['Space_Grotesk'] tracking-widest flex items-center justify-center gap-4">
              <InfinityIcon className="w-5 h-5 text-sky-400" />
              <span className="math-text">FROM ZERO TO HERO IN MATHEMATICS</span>
              <InfinityIcon className="w-5 h-5 text-sky-400" />
            </div>
          </div>
        </ScrollReveal>

        {/* --- About Me Section --- */}
        <ScrollReveal delay={0.2} className="w-full max-w-3xl mb-32 z-10">
          <div className="bg-[#030014]/60 p-8 md:p-12 text-center border-y border-sky-300/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative overflow-hidden backdrop-blur-xl">
            <Orbit className="w-12 h-12 text-sky-400 mx-auto mb-8 opacity-80" />
            
            <p className="text-xl md:text-2xl leading-relaxed text-slate-300 font-['Space_Grotesk'] font-light">
              Known to students as the <strong className="text-sky-300 font-bold star-glow">"Star"</strong> of Mathematics. As a Computer Engineering graduate, I utilize analytical precision to decode the universal language of algorithms and complex proofs. My mission is to elevate learners, guiding them from foundational logic blocks to absolute systemic mastery.
            </p>
          </div>
        </ScrollReveal>

        {/* --- Interactive Links Hub --- */}
        <div className="w-full z-10">
          <ScrollReveal delay={0.3}>
            <div className="flex items-center justify-center gap-6 mb-16">
              <div className="h-[1px] w-12 bg-gradient-to-l from-sky-400/50 to-transparent" />
              <h3 className="text-xl md:text-2xl font-medium tracking-[0.3em] uppercase text-center text-sky-200 font-['JetBrains_Mono']">
                Stellar Guidance Hub
              </h3>
              <div className="h-[1px] w-12 bg-gradient-to-r from-sky-400/50 to-transparent" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.4} className="h-[280px]">
              <MagneticCard href="https://wa.me/201201212002">
                <div className="w-16 h-16 rounded-full bg-[#030014] border border-sky-400/30 flex items-center justify-center mb-6 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
                  <Phone className="w-7 h-7" />
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-widest font-['Space_Grotesk']">Direct Transmission</h4>
                <p className="text-sm text-sky-200/60 font-['JetBrains_Mono'] tracking-wide">
                  [ Secure Line ]<br /><br />Inquiries &amp; Consultations
                </p>
              </MagneticCard>
            </ScrollReveal>

            <ScrollReveal delay={0.5} className="h-[280px]">
              <MagneticCard href="https://chat.whatsapp.com/EqW5kZnqCIG4i9viyVeMsb">
                <div className="w-16 h-16 rounded-full bg-[#030014] border border-indigo-400/30 flex items-center justify-center mb-6 text-indigo-400 shadow-[0_0_15px_rgba(129,140,248,0.2)]">
                  <Users className="w-7 h-7" />
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-widest font-['Space_Grotesk']">Constellation Group</h4>
                <p className="text-sm text-indigo-300/60 font-['JetBrains_Mono'] tracking-wide">
                  [ Interactive Hub ]<br /><br />Join the student network
                </p>
              </MagneticCard>
            </ScrollReveal>

            <ScrollReveal delay={0.6} className="h-[280px]">
              <MagneticCard href="https://www.youtube.com/@engshehabelebady1">
                <div className="w-16 h-16 rounded-full bg-[#030014] border border-rose-400/30 flex items-center justify-center mb-6 text-rose-400 shadow-[0_0_15px_rgba(251,113,133,0.2)]">
                  <Youtube className="w-7 h-7" />
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-widest font-['Space_Grotesk']">Video Observatories</h4>
                <p className="text-sm text-rose-300/60 font-['JetBrains_Mono'] tracking-wide">
                  [ YouTube Broadcast ]<br /><br />Watch guidance models
                </p>
              </MagneticCard>
            </ScrollReveal>
          </div>
        </div>

      </main>
    </>
  );
}
