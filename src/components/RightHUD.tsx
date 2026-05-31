import { motion, AnimatePresence } from 'motion/react';
import { Target, Users, Shield, Zap, Eye, Crosshair, HelpCircle, Activity } from 'lucide-react';
import { SoldierClass, GameMode } from '../types';
import { GAME_MODES, SOLDIER_CLASSES } from '../data';
import { playHoverBlip, playSelectTick } from '../utils/audio';

interface RightHUDProps {
  selectedClassId: string;
  onClassSelected: (soldierClass: SoldierClass) => void;
  selectedModeId: string;
  onModeSelected: (gameMode: GameMode) => void;
}

export default function RightHUD({
  selectedClassId,
  onClassSelected,
  selectedModeId,
  onModeSelected
}: RightHUDProps) {

  const activeClass = SOLDIER_CLASSES.find(sc => sc.id === selectedClassId) || SOLDIER_CLASSES[0];
  const activeMode = GAME_MODES.find(m => m.id === selectedModeId) || GAME_MODES[0];

  const handleClassClick = (sc: SoldierClass) => {
    playSelectTick();
    onClassSelected(sc);
  };

  const handleModeClick = (mode: GameMode) => {
    playSelectTick();
    onModeSelected(mode);
  };

  // Helper function to render class specific icons
  const getClassIcon = (id: string, className: string = "w-4 h-4") => {
    switch (id) {
      case 'assault':
        return <Activity className={className} />;
      case 'recon':
        return <Eye className={className} />;
      case 'sniper':
        return <Crosshair className={className} />;
      case 'support':
        return <Shield className={className} />;
      default:
        return <Target className={className} />;
    }
  };

  return (
    <div id="right-hud" className="relative flex flex-col justify-between h-full pt-4 pb-2 z-10 w-full max-w-sm ml-auto select-none gap-6 lg:gap-8">
      
      {/* 1. Online Stats Indicator (Top-right of mockup) */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col items-end pr-2"
      >
        <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] font-semibold text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          <span>ONLINE</span>
        </div>
        
        <span className="font-display font-black text-white text-4xl tracking-tight -my-1">
          24.8K
        </span>
        
        <span className="font-mono text-7xs tracking-widest text-neutral-400">
          PLAYERS ACTIVE IN COGNITIVE ARENA
        </span>
      </motion.div>

      {/* 2. Interactive Game Modes List */}
      <div className="flex flex-col gap-2.5">
        <span className="font-mono text-9xs text-neutral-500 font-bold tracking-[0.2em] uppercase">
          CHOOSE MATCH OPERATION
        </span>
        
        <div id="game-modes-grid" className="flex flex-col gap-2">
          {GAME_MODES.map((mode) => {
            const isSelected = mode.id === selectedModeId;
            return (
              <div
                key={mode.id}
                onMouseEnter={playHoverBlip}
                onClick={() => handleModeClick(mode)}
                className={`group relative flex items-center justify-between border p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                  isSelected 
                    ? 'border-rose-500/50 bg-rose-950/20 box-glow-red' 
                    : 'border-rose-950/15 bg-neutral-950/40 hover:border-rose-500/25'
                }`}
              >
                
                {/* Active indicator bracket lines */}
                {isSelected && (
                  <>
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-rose-500 rounded-l" />
                    <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-rose-500" />
                    <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-rose-500" />
                  </>
                )}

                <div className="flex items-center gap-3">
                  {/* Bullet hexagon block indicator */}
                  <div className={`p-2 rounded border transition-colors ${
                    isSelected 
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-400' 
                      : 'border-neutral-800 bg-neutral-900/50 text-neutral-500 group-hover:text-neutral-300'
                  }`}>
                    {mode.id === 'tdm' && <Users className="w-4 h-4" />}
                    {mode.id === 'domination' && <Target className="w-4 h-4" />}
                    {mode.id === 'battle_royale' && <Zap className="w-4 h-4" />}
                  </div>

                  <div className="flex flex-col">
                    <span className={`font-display text-xs font-extrabold tracking-widest uppercase transition-colors ${
                      isSelected ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'
                    }`}>
                      {mode.name}
                    </span>
                    <span className="font-mono text-10xs text-neutral-500">
                      {mode.subtitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`font-mono text-11xs px-1.5 py-0.5 rounded border ${
                    mode.intensity === 'Brutal' 
                      ? 'text-red-400 border-red-500/20 bg-red-950/10' 
                      : mode.intensity === 'Tactical'
                      ? 'text-cyan-400 border-cyan-500/20 bg-cyan-950/10'
                      : 'text-amber-400 border-amber-500/20 bg-amber-950/10'
                  }`}>
                    {mode.intensity}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Mode Detail Panel and Expand */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeMode.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="bg-rose-950/5 border border-rose-950/20 rounded p-2.5 text-10xs font-mono text-neutral-400 mt-1">
              <span className="text-rose-400 font-bold uppercase tracking-wider block mb-0.5">MISSION BRIEFING</span>
              {activeMode.description}
              <div className="flex justify-between items-center mt-2 pt-1 border-t border-rose-950/10 text-neutral-500">
                <span>INTEL ASSIGNED: MATCHMAKING</span>
                <span className="text-emerald-400 font-bold">{activeMode.players}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. Choose Your Class Section */}
      <div className="flex flex-col gap-2.5">
        <span className="font-mono text-9xs text-neutral-500 font-bold tracking-[0.2em] uppercase">
          CHOOSE YOUR CLASS
        </span>

        {/* Classes grid selector */}
        <div id="classes-grid" className="grid grid-cols-4 gap-2">
          {SOLDIER_CLASSES.map((sc) => {
            const isSelected = sc.id === selectedClassId;
            return (
              <button
                key={sc.id}
                onMouseEnter={playHoverBlip}
                onClick={() => handleClassClick(sc)}
                className={`group relative py-2.5 px-1 rounded border flex flex-col items-center justify-center gap-1.5 transition-all duration-300 outline-none cursor-pointer ${
                  isSelected 
                    ? 'border-red-500 bg-red-950/20 box-glow-red text-red-400' 
                    : 'border-rose-950/20 bg-neutral-950/50 hover:border-rose-500/30 text-neutral-400 hover:text-neutral-200'
                }`}
                title={`Class: ${sc.name}`}
              >
                {/* Visual anchor notch */}
                {isSelected && (
                  <div className="absolute -top-[1.5px] left-1/2 -translate-x-1/2 w-4 h-1 bg-red-400 rounded-sm" />
                )}

                {getClassIcon(sc.id, `w-4 h-4 ${isSelected ? 'text-red-400 animate-pulse' : 'text-neutral-500 group-hover:text-neutral-300'}`)}

                <span className="font-mono text-10xs tracking-wider font-extrabold block">
                  {sc.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tactical specifications readout of Active Class */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeClass.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="border border-neutral-800/80 bg-neutral-950/80 rounded-lg p-3.5 backdrop-blur-md text-11xs font-mono"
          >
            {/* Header specifications */}
            <div className="flex justify-between items-start border-b border-neutral-800 pb-2 mb-2 select-none">
              <div className="flex flex-col">
                <span className="text-rose-500 text-9xs font-bold tracking-widest uppercase">CLASS PROFILE</span>
                <span className="text-white text-xs font-black tracking-widest uppercase mt-0.5">{activeClass.name}</span>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className="text-neutral-500 text-10xs">DIFFICULTY</span>
                <span className={`font-bold ${
                  activeClass.difficulty === 'Easy' 
                    ? 'text-emerald-400' 
                    : activeClass.difficulty === 'Medium'
                    ? 'text-amber-400'
                    : 'text-red-400'
                }`}>
                  {activeClass.difficulty.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Loadout features lists */}
            <div className="flex flex-col gap-1.5 text-neutral-400">
              <div className="flex justify-between">
                <span className="text-neutral-500 font-semibold text-10xs">SPECIALTY:</span>
                <span className="text-neutral-200">{activeClass.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-semibold text-10xs">PRIMARY:</span>
                <span className="text-neutral-100 font-medium">{activeClass.primaryWeapon}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-semibold text-10xs">UTILITY:</span>
                <span className="text-neutral-200">{activeClass.tacticalGear}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-semibold text-10xs">TACTICAL PERK:</span>
                <span className="text-cyan-400 font-semibold">{activeClass.perk}</span>
              </div>
            </div>

            {/* Performance Stat Bars (Star bars in modern HUD design) */}
            <div className="grid grid-cols-2 gap-4 mt-3 pt-2.5 border-t border-neutral-900">
              
              {/* Armor Rating */}
              <div className="flex flex-col gap-1 select-none">
                <div className="flex justify-between text-neutral-500 text-11xs">
                  <span>ARMOR RATING</span>
                  <span className="font-bold text-neutral-300">{activeClass.armorRating}/5</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-1.5 flex-1 rounded-xs transition-colors duration-500 ${
                        idx < activeClass.armorRating ? 'bg-red-500 box-glow-red' : 'bg-neutral-800'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Mobility Rating */}
              <div className="flex flex-col gap-1 select-none">
                <div className="flex justify-between text-neutral-500 text-11xs">
                  <span>MOBILITY SPEED</span>
                  <span className="font-bold text-neutral-300">{activeClass.mobilityRating}/5</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-1.5 flex-1 rounded-xs transition-colors duration-500 ${
                        idx < activeClass.mobilityRating ? 'bg-cyan-400 box-glow-cyan' : 'bg-neutral-800'
                      }`}
                    />
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
