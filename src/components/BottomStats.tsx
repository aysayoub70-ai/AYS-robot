import { motion } from 'motion/react';
import { Target, Sword, Compass, Award } from 'lucide-react';
import { BOTTOM_STATS } from '../data';
import { playHoverBlip } from '../utils/audio';

export default function BottomStats() {

  // Helper icons for stats
  const getStatIcon = (label: string) => {
    switch (label) {
      case 'WEAPONS':
        return <Sword className="w-4 h-4 text-rose-500" />;
      case 'MAPS':
        return <Compass className="w-4 h-4 text-cyan-400" />;
      case 'MODES':
        return <Award className="w-4 h-4 text-amber-500" />;
      case 'POSSIBILITIES':
        return <Target className="w-4 h-4 text-emerald-400" />;
      default:
        return <Target className="w-4 h-4" />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      id="bottom-stats-console" 
      className="relative z-10 w-full"
    >
      {/* Sleek sci-fi double boundary wrap */}
      <div className="relative border border-neutral-800/80 bg-neutral-950/60 p-4 shadow-xl backdrop-blur-md rounded-xl max-w-5xl mx-auto overflow-hidden">
        
        {/* Subtle background tech line matrix */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-rose-500/30 to-transparent" />
        
        {/* Micro bracket decoration accents */}
        <div className="absolute top-1 left-1.5 text-[8px] font-mono text-neutral-600 font-extrabold select-none">
          SYS_MONITOR_HUD: ACTIVE
        </div>
        <div className="absolute top-1 right-2 text-[8px] font-mono text-rose-500 font-bold select-none animate-pulse">
          LINK FEED ●
        </div>

        {/* Diagonal border notch style */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-rose-500/40" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-rose-500/40" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-rose-500/40" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-rose-500/40" />

        {/* Stats Columns layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-neutral-800/70 py-1 select-none">
          {BOTTOM_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              onMouseEnter={playHoverBlip}
              className="group flex flex-col items-center justify-center text-center p-3 md:p-1 transition-all duration-300 hover:bg-neutral-900/10 cursor-alias"
            >
              {/* Dynamic decorative icon with glow */}
              <div className="flex items-center gap-1.5">
                {getStatIcon(stat.label)}
                <span className="font-mono text-9xs text-neutral-500 font-extrabold tracking-widest uppercase transition-colors group-hover:text-neutral-300">
                  {stat.label}
                </span>
              </div>

              {/* Huge numeric metric */}
              <span className={`font-display font-black text-white text-2xl md:text-3.5xl tracking-tight transition-transform duration-300 group-hover:scale-105 ${
                stat.label === 'POSSIBILITIES' ? 'text-shadow glow-green' : ''
              }`}>
                {stat.value}
              </span>

              {/* Sub descriptor description */}
              <span className="font-mono text-11xs text-neutral-400 mt-0.5 tracking-wider uppercase font-semibold group-hover:text-rose-500 transition-colors">
                {stat.description}
              </span>

              {/* Little telemetry notch line at the bottom */}
              <div className="w-10 h-0.5 mt-2 bg-neutral-800 rounded group-hover:w-16 group-hover:bg-rose-500 transition-all duration-300" />
            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}
