import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Play, Volume2, VolumeX } from 'lucide-react';
import { playHoverBlip, playSelectTick } from '../utils/audio';

interface HeaderProps {
  onWatchTrailer: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

export default function Header({ onWatchTrailer, isMuted, toggleMute }: HeaderProps) {
  const [activeTab, setActiveTab] = useState('HOME');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ['HOME', 'LOADOUT', 'BATTLE PASS', 'ARENAS', 'ABOUT'];

  const handleTabClick = (tab: string) => {
    playSelectTick();
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header id="nexus-header" className="relative z-50 w-full border-b border-rose-950/20 bg-black/40 backdrop-blur-md px-6 py-4 transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        
        {/* Brand Logo Section */}
        <div 
          id="nexus-logo" 
          className="flex items-center gap-3 cursor-pointer group"
          onMouseEnter={playHoverBlip}
          onClick={() => handleTabClick('HOME')}
        >
          {/* Custom vector logo representing the red futuristic phoenix/shield badge */}
          <div className="relative h-10 w-10 flex items-center justify-center">
            <svg 
              className="h-full w-full filter drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] group-hover:scale-105 transition-transform duration-300"
              viewBox="0 0 100 100" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer sharp left chevron wing */}
              <path d="M15 15 L35 75 L45 50 L15 15 Z" fill="#EF4444" />
              {/* Outer sharp right chevron wing */}
              <path d="M85 15 L65 75 L55 50 L85 15 Z" fill="#EF4444" />
              {/* Center V prong */}
              <path d="M50 25 L40 50 L50 85 L60 50 L50 25 Z" fill="#EF4444" opacity="0.9" />
              {/* Internal neon crosshairs design */}
              <circle cx="50" cy="50" r="10" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" opacity="0.8" />
              <line x1="50" y1="35" x2="50" y2="65" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.5" />
              <line x1="35" y1="50" x2="65" y2="50" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.5" />
            </svg>
          </div>
          <div className="flex flex-col select-none">
            <span className="font-display text-xl font-bold tracking-[0.25em] text-white">
              NEXUS
            </span>
            <span className="font-mono text-7xs tracking-[0.4em] text-rose-500 font-semibold -mt-0.5">
              FRONTLINE
            </span>
          </div>
        </div>

        {/* Global Sound & Desktop System Navigation menu */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6 border-r border-rose-950/30 pr-6 mr-2">
            {navItems.map((item) => (
              <div
                key={item}
                className="relative cursor-pointer py-1 text-xs tracking-wider font-mono font-medium transition-all duration-300"
                onMouseEnter={playHoverBlip}
                onClick={() => handleTabClick(item)}
              >
                <span className={item === activeTab ? 'text-white font-bold' : 'text-neutral-500 hover:text-neutral-200'}>
                  {item}
                </span>
                
                {/* Underline matching the reference image red glow design */}
                {item === activeTab && (
                  <motion.div
                    layoutId="activeHeaderUnderline"
                    className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-rose-500 box-glow-red"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Background Audio Mute/Unmute quicktoggle */}
          <button 
            onClick={() => {
              playSelectTick();
              toggleMute();
            }}
            onMouseEnter={playHoverBlip}
            className="p-1 px-2.5 rounded border border-rose-950/40 bg-rose-950/10 text-neutral-400 hover:text-rose-500 hover:border-rose-500/30 flex items-center gap-1.5 transition-all text-10xs font-mono"
            title="Toggle environmental audio"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-rose-500 animate-pulse" />}
            <span>AUDIO</span>
          </button>
        </nav>

        {/* Desktop Interactive Watch Trailer Button */}
        <div id="desktop-cta" className="hidden lg:flex items-center gap-4">
          <button
            onMouseEnter={playHoverBlip}
            onClick={() => {
              playSelectTick();
              onWatchTrailer();
            }}
            className="group relative flex items-center gap-3 overflow-hidden rounded-md border border-white/15 bg-neutral-950/50 px-5 py-2 font-mono text-xs text-neutral-300 shadow-2xl transition-all hover:border-rose-500 hover:text-white"
          >
            {/* Top right cut corner decorative styling */}
            <div className="absolute right-0 top-0 h-1.5 w-1.5 bg-neutral-800 rotate-45 transform translate-x-1 -translate-y-1" />
            
            <span className="tracking-[0.15em] font-medium transition-all group-hover:translate-x-0.5">
              WATCH TRAILER
            </span>
            <div className="relative flex h-5 w-5 items-center justify-center rounded-full bg-rose-600/10 border border-rose-500/20 group-hover:bg-rose-500/20 transition-all">
              <Play className="h-2.5 w-2.5 fill-rose-500 stroke-rose-500 group-hover:scale-110 transition-transform" />
            </div>
          </button>

          {/* Standard burger decor button */}
          <button 
            onMouseEnter={playHoverBlip}
            onClick={() => {
              playSelectTick();
              onWatchTrailer();
            }}
            className="flex h-9 w-9 items-center justify-center rounded border border-rose-950/20 bg-rose-950/10 text-neutral-400 hover:text-white hover:border-neutral-700 transition"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-3">
          <button 
            onClick={toggleMute}
            className="p-2 text-rose-500 bg-rose-950/10 border border-rose-950/30 rounded"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              playSelectTick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="flex h-9 w-9 items-center justify-center rounded border border-rose-950/45 bg-rose-950/10 text-neutral-300 transition-all hover:bg-neutral-900"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Slide-out Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute left-0 right-0 top-full z-40 border-b border-rose-950/30 bg-neutral-950/95 backdrop-blur-xl px-5 py-6 flex flex-col gap-4 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              <span className="font-mono text-9xs text-rose-400 font-bold uppercase tracking-widest pl-2">
                TAC-LINK SATELLITE
              </span>
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleTabClick(item)}
                  className={`w-full py-2.5 text-left pl-3 rounded-lg font-mono text-sm tracking-widest transition ${
                    item === activeTab 
                      ? 'bg-rose-950/30 text-rose-400 border-l-2 border-rose-500 font-bold' 
                      : 'text-neutral-400 hover:bg-neutral-900/60 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="h-[1px] bg-rose-900/10 my-1" />

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onWatchTrailer();
              }}
              className="flex w-full items-center justify-between rounded-lg bg-rose-600/10 border border-rose-500/25 py-3 px-4 font-mono text-xs text-rose-200 hover:bg-rose-500 hover:text-white transition-all"
            >
              <div className="flex items-center gap-2">
                <Play className="h-3 w-3 fill-rose-500 stroke-rose-500" />
                <span className="font-bold tracking-widest">TACTICAL TRAILER</span>
              </div>
              <span className="text-10xs text-rose-500 bg-black/60 px-1.5 py-0.5 rounded border border-rose-500/20">LIVEFEED</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
