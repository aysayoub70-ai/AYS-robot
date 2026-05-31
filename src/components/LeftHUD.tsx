import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, MapPin, ChevronRight, Compass } from 'lucide-react';
import { MAPS } from '../data';
import { playHoverBlip, playSelectTick, playChargeSwell } from '../utils/audio';

interface LeftHUDProps {
  onPlayClicked: () => void;
  onExploreClicked: () => void;
  onMapChanged: (mapId: string) => void;
}

export default function LeftHUD({ onPlayClicked, onExploreClicked, onMapChanged }: LeftHUDProps) {
  const [currentMapIndex, setCurrentMapIndex] = useState(0);

  const activeMap = MAPS[currentMapIndex];

  const handleMapChange = (index: number) => {
    playSelectTick();
    setCurrentMapIndex(index);
    onMapChanged(MAPS[index].id);
  };

  return (
    <div id="left-hud" className="relative flex flex-col justify-between h-full pt-4 pb-2 z-10 w-full max-w-lg lg:max-w-xl">
      
      {/* Upper Badge & Headline Module */}
      <div className="flex flex-col gap-5 select-none">
        
        {/* Dynamic Bracket Tagline */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 w-fit"
        >
          {/* Cyan/Orange Sci-fi Brackets */}
          <div className="flex items-center gap-1 bg-rose-950/10 border-y border-rose-500/25 px-4.5 py-1.5 rounded text-9xs font-mono tracking-[0.25em] text-cyan-400">
            <span className="text-rose-500 font-extrabold mr-1">&lt;</span>
            <span className="text-neutral-300 font-bold">THE FUTURE. </span>
            <span className="text-white font-extrabold text-shadow glow-cyan"> NO LIMITS.</span>
            <span className="text-rose-500 font-extrabold ml-1">&gt;</span>
          </div>
        </motion.div>

        {/* Title Group - Future is Yours (Ref Image exact text style) */}
        <div className="flex flex-col -space-y-1">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-black text-white text-5xl md:text-7xl tracking-tighter uppercase leading-[0.95] drop-shadow-md select-none"
          >
            FUTURE IS
          </motion.h1>
          
          {/* Graffitied, brush stroke red text */}
          <motion.div 
            initial={{ opacity: 0, rotate: -4, scale: 0.9 }}
            animate={{ opacity: 1, rotate: -1.5, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, type: 'spring', stiffness: 120 }}
            className="relative w-fit -mt-1 md:-mt-2 filter drop-shadow-[0_4px_16px_rgba(239,68,68,0.7)]"
          >
            <span className="font-brush text-red-500 text-6xl md:text-8xl tracking-wider select-none transform block select-none uppercase">
              YOURS.
            </span>
            {/* Corner visual blood splat decorative accent */}
            <span className="absolute -right-5 bottom-4 w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          </motion.div>
        </div>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-neutral-400 font-sans text-xs md:text-sm leading-relaxed max-w-sm md:max-w-md"
        >
          Jump into <span className="text-rose-500 font-semibold animate-pulse">fast-paced FPS</span> battles set in a futuristic world. <span className="text-white font-bold tracking-wider">Adapt. Aim. Conquer.</span>
        </motion.p>

        {/* CTA Buttons Layout */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center gap-4 mt-2"
        >
          {/* Custom Hexagon bevelled Play Now Button */}
          <button
            onClick={() => {
              playChargeSwell();
              onPlayClicked();
            }}
            onMouseEnter={playHoverBlip}
            className="group relative flex h-12 items-center justify-center px-10 font-mono text-xs font-bold text-white transition-all bg-gradient-to-r from-red-600 to-rose-700 hover:from-rose-500 hover:to-orange-500 rounded-md box-glow-red overflow-hidden cursor-pointer"
          >
            {/* Left and right notch styling */}
            <div className="absolute left-0 bottom-0 top-0 w-1 bg-white/40 group-hover:bg-white" />
            <div className="flex items-center gap-2 tracking-[0.2em]">
              <span>PLAY NOW</span>
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
            {/* Glowing tracer spark */}
            <div className="absolute -top-12 -left-12 h-24 w-1 bg-white/20 rotate-12 group-hover:animate-ping duration-1000" />
          </button>

          {/* Outline explore button */}
          <button
            onClick={() => {
              playSelectTick();
              onExploreClicked();
            }}
            onMouseEnter={playHoverBlip}
            className="group relative flex h-12 items-center justify-center border border-neutral-700 hover:border-cyan-500/50 hover:bg-cyan-500/5 px-8 font-mono text-xs font-medium text-neutral-300 hover:text-white transition-all rounded-md cursor-pointer"
          >
            <div className="absolute right-0 top-0 w-1.5 h-1.5 border-t border-r border-neutral-500 group-hover:border-cyan-400" />
            <div className="absolute left-0 bottom-0 w-1.5 h-1.5 border-b border-l border-neutral-500 group-hover:border-cyan-400" />
            <div className="flex items-center gap-2 tracking-[0.2em] font-semibold">
              <Compass className="w-4 h-4 text-neutral-500 group-hover:text-cyan-400 transition-colors" />
              <span>EXPLORE</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
            </div>
          </button>
        </motion.div>

      </div>

      {/* Slide Carousel selector map preview at bottom-left corner */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 md:mt-12 w-fit pr-4"
      >
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <span className="text-shadow bg-red-650/10 border border-red-500/30 text-rose-500 text-9xs font-mono font-bold tracking-widest px-2 py-0.5 rounded animate-pulse">
              NEW CAMPAIGN
            </span>
            <span className="font-mono text-10xs text-neutral-500">
              LOC: {activeMap.locationCode}
            </span>
          </div>

          {/* Interactive map card */}
          <div 
            onMouseEnter={playHoverBlip}
            className="relative flex items-center gap-4 bg-neutral-950/70 border border-rose-950/30 p-3 rounded-lg backdrop-blur-md overflow-hidden max-w-sm"
          >
            {/* Simulated Neon Preview Thumbnail */}
            <div className="relative w-28 h-18 bg-neutral-900 border border-neutral-800 rounded overflow-hidden group/thumb flex items-center justify-center">
              
              {/* Dynamic decorative backdrop using SVG grid and glowing accents in place of static images */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/20 via-neutral-950 to-orange-950/20" />
              
              {/* Tactical scan grid overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e1b4b_1px,transparent_1px)] [background-size:8px_8px] opacity-40" />
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeMap.id}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 flex flex-col justify-between p-1.5 pt-2"
                >
                  <div className="text-11xs font-mono text-cyan-400 font-bold bg-neutral-950/80 px-1 py-0.5 rounded border border-neutral-800/40 w-fit">
                    GRID ONLINE
                  </div>
                  {/* Floating abstract target vector */}
                  <div className="self-center flex items-center justify-center w-6 h-6 border border-rose-500/30 rounded-full animate-spin [animation-duration:8s]">
                    <div className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
                  </div>
                  <div className="text-12xs font-mono text-neutral-500 self-end">
                    LAT/LONG ERR
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Overlay Play Symbol */}
              <div className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-rose-600/25 border border-rose-500/40 backdrop-blur-xs group-hover/thumb:scale-110 transition-all cursor-pointer shadow-lg shadow-rose-500/10">
                <Play className="h-2.5 w-2.5 fill-red-400 stroke-red-400" />
              </div>
            </div>

            {/* Map info texts */}
            <div className="flex flex-col select-none pr-1 justify-center">
              <span className="font-mono text-7xs text-neutral-500 font-semibold tracking-wider">MAP TITLE</span>
              <span className="font-display text-sm font-black text-white tracking-widest uppercase -mt-0.5">
                {activeMap.name}
              </span>
              <span className="font-sans text-10xs text-neutral-400 line-clamp-1">
                {activeMap.tagline}
              </span>
              
              {/* Horizontal line and availability status */}
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-10xs font-mono text-emerald-400 tracking-widest uppercase">
                  {activeMap.duration}
                </span>
              </div>
            </div>
          </div>

          {/* Pagination Indicators as requested */}
          <div className="flex items-center gap-1.5 pl-1.5 mt-1">
            {MAPS.map((map, idx) => (
              <button
                key={map.id}
                onClick={() => handleMapChange(idx)}
                className={`transition-all duration-300 outline-none ${
                  idx === currentMapIndex 
                    ? 'w-5 h-1.5 bg-rose-500 rounded-lg' 
                    : 'w-1.5 h-1.5 bg-neutral-700 hover:bg-neutral-500 rounded-full'
                }`}
                title={`Switch to map ${map.name}`}
              />
            ))}
          </div>

        </div>
      </motion.div>

    </div>
  );
}
