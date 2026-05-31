import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Volume2, VolumeX, X, Radio, RefreshCw, Terminal, Eye, Shield, Award, Cpu, Swords, Zap } from 'lucide-react';
import Header from './components/Header';
import LeftHUD from './components/LeftHUD';
import RightHUD from './components/RightHUD';
import BottomStats from './components/BottomStats';
import { playHoverBlip, playSelectTick, playChargeSwell, playAlarm } from './utils/audio';
import { SoldierClass, GameMode } from './types';
import { SOLDIER_CLASSES, GAME_MODES, MAPS } from './data';

export default function App() {
  // Application State Orchestration
  const [selectedClass, setSelectedClass] = useState<SoldierClass>(SOLDIER_CLASSES[0]);
  const [selectedMode, setSelectedMode] = useState<GameMode>(GAME_MODES[0]);
  const [activeMapId, setActiveMapId] = useState<string>(MAPS[0].id);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(true);
  
  // Tactical Modal states
  const [isTrailerOpen, setIsTrailerOpen] = useState<boolean>(false);
  const [isMatchfinding, setIsMatchfinding] = useState<boolean>(false);
  const [matchCountdown, setMatchCountdown] = useState<number>(5);
  const [matchfindingStage, setMatchfindingStage] = useState<string>('INITIATING TAC-LINK...');

  // Matchmaking process timer
  const matchIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Background audio ambient drone synthesis loop
  const ambientOscillatorRef = useRef<OscillatorNode | null>(null);
  const ambientGainRef = useRef<GainNode | null>(null);
  const ambientCtxRef = useRef<AudioContext | null>(null);

  // Background Video reference
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Toggle video playback and environmental synthesiser drone safely
  const toggleMute = () => {
    const nextMuteState = !isAudioMuted;
    setIsAudioMuted(nextMuteState);

    // Sync HTML5 video volume
    if (videoRef.current) {
      videoRef.current.muted = nextMuteState;
      if (!nextMuteState) {
        videoRef.current.play().catch(() => {});
      }
    }

    if (!nextMuteState) {
      startAmbientSynthDrone();
    } else {
      stopAmbientSynthDrone();
    }
  };

  // Safe programmatic continuous low humming drone synthesizer mimicking tactical spaceship reactor
  const startAmbientSynthDrone = () => {
    try {
      if (typeof window === 'undefined') return;
      
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const actx = ambientCtxRef.current || new AudioContextClass();
      ambientCtxRef.current = actx;

      if (actx.state === 'suspended') {
        actx.resume();
      }

      // Stop any existing drone before starting new one
      stopAmbientSynthDrone();

      const osc = actx.createOscillator();
      const gain = actx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(55, actx.currentTime); // Deep A1 frequency
      
      // Fine-grained filter for low frequency rumble
      const filter = actx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(120, actx.currentTime);

      gain.gain.setValueAtTime(0.0, actx.currentTime);
      gain.gain.linearRampToValueAtTime(0.18, actx.currentTime + 1.5); // Fade in gently

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(actx.destination);

      osc.start();

      ambientOscillatorRef.current = osc;
      ambientGainRef.current = gain;
    } catch (e) {
      console.warn('Failed to start ambient synth drone:', e);
    }
  };

  const stopAmbientSynthDrone = () => {
    try {
      if (ambientGainRef.current && ambientCtxRef.current) {
        const actx = ambientCtxRef.current;
        const currentGain = ambientGainRef.current;
        
        currentGain.gain.setValueAtTime(currentGain.gain.value, actx.currentTime);
        currentGain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.5);
      }
      
      setTimeout(() => {
        if (ambientOscillatorRef.current) {
          ambientOscillatorRef.current.stop();
          ambientOscillatorRef.current.disconnect();
          ambientOscillatorRef.current = null;
        }
      }, 500);
    } catch (e) {
      // Ignore cleanup errors
    }
  };

  // Launch a realistic matchmaking simulation countdown with synth alarm counts
  const startMatchfinding = () => {
    setIsMatchfinding(true);
    setMatchCountdown(5);
    setMatchfindingStage('ESTABLISHING SAT-LINK TO NEST...');
    playAlarm();

    if (matchIntervalRef.current) clearInterval(matchIntervalRef.current);

    matchIntervalRef.current = setInterval(() => {
      setMatchCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(matchIntervalRef.current!);
          setMatchfindingStage('COGNITIVE COUPLING COMPLETE. TRANSFERRING EMBARK!');
          playChargeSwell();
          setTimeout(() => {
            setIsMatchfinding(false);
          }, 1500);
          return 0;
        }
        
        // Pitch countdown tick sound alarms!
        playAlarm();
        
        const stages = [
          'SECURED SATELLITE HANDSHAKE...',
          'SCANNING SECTOR COGNITIVE PORTS...',
          'LOCKING SUB-ORBITAL TRAJECTORY...',
          'WARPING SHIELD VESTMENTS...',
          'EMBARKING COMBATANTS...'
        ];
        const nextStage = stages[5 - prev] || 'FINAL TUNING COGNITIVE NODES...';
        setMatchfindingStage(nextStage);
        
        return prev - 1;
      });
    }, 1200);
  };

  const cancelMatchfinding = () => {
    playSelectTick();
    if (matchIntervalRef.current) clearInterval(matchIntervalRef.current);
    setIsMatchfinding(false);
  };

  // Auto clean intervals on dismount
  useEffect(() => {
    return () => {
      if (matchIntervalRef.current) clearInterval(matchIntervalRef.current);
      stopAmbientSynthDrone();
    };
  }, []);

  return (
    <div 
      id="nexus-frontline-app" 
      className="relative flex flex-col justify-between min-h-screen w-full bg-neutral-950 text-white overflow-x-hidden font-sans select-none"
    >
      
      {/* HUD background ambient scanlines & grids */}
      <div className="absolute inset-0 z-1 pointer-events-none bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_95%,rgba(13,10,20,0.45)_95%)] bg-[size:100%_4px] opacity-15" />
      <div className="absolute inset-0 z-1 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.02)_0%,rgba(0,0,0,0.85)_95%)]" />

      {/* Embedded looped background video from Google Flow */}
      <video
        ref={videoRef}
        src="https://labs.google/fx/api/og-video/shared/9368cee1-755d-4bed-a413-37c9a3d9ac16"
        autoPlay
        loop
        muted={isAudioMuted}
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-75 md:opacity-85 mix-blend-screen transition-opacity duration-700"
      />

      {/* Top Banner Navigation */}
      <Header 
        onWatchTrailer={() => setIsTrailerOpen(true)} 
        isMuted={isAudioMuted}
        toggleMute={toggleMute}
      />

      {/* Interactive HUD interface panels wrapper */}
      <main className="relative z-10 flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 items-stretch">
        
        {/* LEFT COLUMN METRICS BAR & TACTICAL DECANTER DECORATIONS (Ref Image far left) */}
        <div className="hidden md:flex lg:col-span-1 flex-col items-center justify-start gap-4 py-4 pr-1 text-neutral-500 border-r border-rose-950/15">
          <div className="flex flex-col items-center select-none font-mono text-[9px] tracking-[0.2em] font-semibold text-rose-500">
            <span>CAL_01</span>
            {/* Tiny arrow */}
            <span className="text-rose-500 animate-pulse text-xs mt-0.5">▼</span>
          </div>

          {/* Calibrated Level Tick mark scales exact visual recreation of the gauge in the image! */}
          <div className="relative flex-grow flex flex-col justify-between w-6 py-6 border-x border-neutral-800/40">
            <div className="flex flex-col gap-1 items-center">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className={`h-[2px] rounded-xs transition-colors ${
                    i === 2 ? 'w-4.5 bg-rose-500 box-glow-red' : i === 7 ? 'w-3.5 bg-cyan-400' : 'w-2 bg-neutral-800'
                  }`} 
                />
              ))}
            </div>

            {/* Glowing warning tag */}
            <div className="rotate-270 -my-6 origin-center whitespace-nowrap text-[8px] font-mono tracking-widest text-neutral-600 uppercase">
              GRID: LATENCY_LINK_A9
            </div>

            <div className="flex flex-col gap-1 items-center">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className={`h-[2px] rounded-xs transition-colors ${
                    i === 5 ? 'w-4 bg-red-400' : 'w-2 bg-neutral-800'
                  }`} 
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center text-center select-none">
            <span className="font-mono text-[8px] text-neutral-600 block">HUD v2.4</span>
            <span className="font-mono text-[9px] font-bold text-center text-cyan-400">ONLINE</span>
          </div>
        </div>

        {/* LEFT SIDE HUD INFORMATION PANELS */}
        <div className="lg:col-span-6 flex flex-col justify-between pt-2">
          <LeftHUD 
            onPlayClicked={startMatchfinding} 
            onExploreClicked={() => {
              playSelectTick();
              setIsTrailerOpen(true);
            }} 
            onMapChanged={(id) => {
              setActiveMapId(id);
            }}
          />
        </div>

        {/* CENTER COLUMN HOVER GAUGE (Spacer between Left & Right side of HUD framing the soldier) */}
        <div id="center-soldier-frame" className="hidden lg:col-span-1 pointer-events-none" />

        {/* RIGHT SIDE DETAILED CONTROLLERS */}
        <div className="lg:col-span-4 flex flex-col justify-between pt-2">
          <RightHUD 
            selectedClassId={selectedClass.id} 
            onClassSelected={setSelectedClass}
            selectedModeId={selectedMode.id}
            onModeSelected={setSelectedMode}
          />
        </div>

      </main>

      {/* BOTTOM CONSOLE GRID TELEMETRY PANEL */}
      <footer className="relative z-10 w-full px-4 md:px-8 pb-8 pt-4">
        <BottomStats />
      </footer>

      {/* AUDIO PROMPT FOR CHROME/SAFARI AUTO-PLAY SECURITY INJECT */}
      <AnimatePresence>
        {isAudioMuted && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-3 right-3 z-50 flex items-center gap-3 bg-neutral-950/90 border border-rose-500/35 px-4 py-2.5 rounded-lg shadow-2xl backdrop-blur-md cursor-pointer select-none"
            onClick={toggleMute}
            onMouseEnter={playHoverBlip}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <div className="flex flex-col">
              <span className="font-mono text-10xs text-neutral-400 uppercase font-semibold">COGNITIVE FEED AVAILABLE</span>
              <span className="font-display text-[11px] font-bold tracking-wider text-rose-300">CLICK TO ENABLE FULL SOUND HUD</span>
            </div>
            <VolumeX className="w-4 h-4 text-rose-400" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. MODAL TRAILER popover screen */}
      <AnimatePresence>
        {isTrailerOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl border border-neutral-700/60 bg-neutral-950 rounded-xl overflow-hidden shadow-2xl"
            >
              
              {/* Modal header details */}
              <div className="flex items-center justify-between border-b border-neutral-800 p-4">
                <div className="flex items-center gap-3 select-none">
                  <div className="p-2 bg-red-650/10 border border-red-500/20 text-rose-500 rounded-md">
                    <Radio className="w-4 h-4 animate-pulse" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-9xs text-rose-400 tracking-widest font-bold">TACTICAL SATELLITE LIVEFEED</span>
                    <span className="font-display text-sm font-black text-white tracking-widest uppercase">NEXUS_CINEMATIC_REQUISITION.MP4</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    playSelectTick();
                    setIsTrailerOpen(false);
                  }}
                  onMouseEnter={playHoverBlip}
                  className="p-1 px-2.5 rounded border border-neutral-800 hover:border-rose-500/50 hover:bg-rose-500/5 text-neutral-400 hover:text-white transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Theater Mode display video */}
              <div className="relative aspect-video bg-black flex items-center justify-center">
                <iframe
                  src="https://labs.google/fx/api/og-video/shared/9368cee1-755d-4bed-a413-37c9a3d9ac16"
                  title="Nexus Cinematic Trailer"
                  className="w-full h-full border-0 absolute inset-0 z-10 select-none pointer-events-none"
                  allow="autoplay; muted; loop"
                />
                
                {/* Visual sci-fi diagnostics metrics layered overlay */}
                <div className="absolute inset-x-0 bottom-4 z-20 flex justify-between px-6 pointer-events-none select-none select-none font-mono text-[9px] text-cyan-400/80 drop-shadow-md">
                  <div className="flex flex-col gap-0.5">
                    <span>SATELLITE SYNC: L-O-E LINK B3</span>
                    <span>FPS: 60.0 // LATENCY: 12MS</span>
                  </div>
                  <div className="text-right flex flex-col gap-0.5">
                    <span>SECTOR TARGET: NEON DISTRICT</span>
                    <span>COGNITIVE LOCK: 100% SUCCESS</span>
                  </div>
                </div>

                {/* Tactical camera wireframes overlay */}
                <div className="absolute inset-6 z-20 border border-white/5 pointer-events-none">
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-rose-500/50" />
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-rose-500/50" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-rose-500/50" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-rose-500/50" />
                  
                  {/* Center static aiming dot */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
                    <div className="absolute w-6 h-6 border border-rose-500/25 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Descriptive interactive detail */}
              <div className="p-4 bg-neutral-900/40 border-t border-neutral-800 font-mono text-11xs text-neutral-400 select-none flex flex-col md:flex-row justify-between gap-3">
                <div className="max-w-xl">
                  <p className="text-neutral-200 font-semibold mb-1">OPERATION INTEL REPORT</p>
                  <p>Deploy directly to the Frontline to secure volatile cognitive elements from rival corporate syndicates. Customize your combat classes, coordinate sniper defense paths with your fireteam, and lock your drop pods to gain tactical superior ratios in fast-paced battlefield scenarios.</p>
                </div>
                <div className="flex flex-col justify-end items-end shrink-0">
                  <span className="text-rose-500 font-bold text-9xs tracking-wider">SECURE SENSOR CLEARANCE</span>
                  <span className="text-white font-extrabold text-xs">AGE CLASSIFIED: 18+</span>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MATCHMAKING RADAR SIMULATOR SCREEN OVERLAY */}
      <AnimatePresence>
        {isMatchfinding && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
          >
            {/* Pulsing Radar rings background vector */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-10 pointer-events-none">
              <div className="w-96 h-96 border border-cyan-400 rounded-full animate-ping [animation-duration:4s]" />
              <div className="w-168 h-168 border border-rose-500 rounded-full absolute animate-ping [animation-duration:8s]" />
            </div>

            <motion.div 
              initial={{ scale: 0.9, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-md border border-rose-500/40 bg-zinc-950 p-6 rounded-xl shadow-2xl text-center flex flex-col items-center gap-6 z-10"
            >
              
              {/* Spinning status tracker hex */}
              <div className="relative w-20 h-20 flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  className="absolute inset-0 border-2 border-dashed border-rose-500 rounded-full"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="absolute inset-2 border border-cyan-400 rounded-full"
                />
                <Swords className="w-8 h-8 text-rose-500 animate-pulse" />
              </div>

              {/* Log outputs */}
              <div className="flex flex-col gap-1 w-full select-none">
                <span className="font-mono text-9xs text-rose-400 font-bold tracking-[0.25em] uppercase">LINKING SATELLITE...</span>
                <span className="font-display text-2xl font-black text-white uppercase tracking-wider">
                  MATCHMAKING COMMENCING
                </span>
                
                {/* Numeric Clock */}
                {matchCountdown > 0 ? (
                  <div className="font-mono text-5xl font-black text-white glow-red my-1">
                    00:0{matchCountdown}
                  </div>
                ) : (
                  <div className="font-mono text-5xl font-black text-emerald-400 glow-green my-1">
                    READY!
                  </div>
                )}
                
                <span className="font-mono text-10xs text-neutral-400 bg-neutral-900 border border-neutral-800/80 rounded py-2 px-3 mt-1 min-h-10 flex items-center justify-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-rose-500 animate-pulse shrink-0" />
                  <span>{matchfindingStage}</span>
                </span>
              </div>

              {/* Options specs list */}
              <div className="w-full text-left bg-neutral-950 border border-neutral-900 rounded p-3 text-11xs font-mono text-neutral-400 flex flex-col gap-1.5">
                <div className="flex justify-between">
                  <span>DEPLOY CLASS:</span>
                  <span className="text-white font-bold">{selectedClass.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>TACTICAL MOD:</span>
                  <span className="text-rose-500 font-bold">{selectedMode.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>DROP SECTOR:</span>
                  <span className="text-cyan-400 font-bold">
                    {MAPS.find(m => m.id === activeMapId)?.name || MAPS[0].name}
                  </span>
                </div>
              </div>

              {/* Cancel Button */}
              <button
                onClick={cancelMatchfinding}
                className="w-full py-3 bg-neutral-900 hover:bg-red-950/20 text-neutral-400 hover:text-red-400 border border-neutral-800 hover:border-red-500/30 rounded-lg text-xs font-mono tracking-widest font-bold transition-all cursor-pointer"
              >
                ABORT EMBARKATION SEQUENCE
              </button>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
