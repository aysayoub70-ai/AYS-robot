import { GameMode, SoldierClass, MapCampaign, BottomStat } from './types';

export const GAME_MODES: GameMode[] = [
  {
    id: 'tdm',
    name: 'TEAM DEATHMATCH',
    subtitle: '6v6 • Fast & Brutal',
    description: 'High-octane team-vs-team combat. The first squad to secure 100 eliminations wins.',
    players: '12K active',
    intensity: 'Brutal'
  },
  {
    id: 'domination',
    name: 'DOMINATION',
    subtitle: 'Capture. Control. Win.',
    description: 'Hold three strategic nodes across the combat zone. Strategy and reinforcement are key to hold the line.',
    players: '8.4K active',
    intensity: 'Tactical'
  },
  {
    id: 'battle_royale',
    name: 'BATTLE ROYALE',
    subtitle: 'Survive the Chaos.',
    description: 'Drop solo or in squads of three. Evade the toxic radiation wall and stand victorious as the last squad alive.',
    players: '4.4K active',
    intensity: 'Survival'
  }
];

export const SOLDIER_CLASSES: SoldierClass[] = [
  {
    id: 'assault',
    name: 'ASSAULT',
    role: 'Frontline Skirmisher',
    primaryWeapon: 'XAR-44 Redline Assault Rifle',
    tacticalGear: 'Nanite Medpack (Self Heal)',
    perk: 'Gung-Ho (Fire weapons while running)',
    armorRating: 4,
    mobilityRating: 4,
    difficulty: 'Easy'
  },
  {
    id: 'recon',
    name: 'RECON',
    role: 'Intel Gatherer & Spotter',
    primaryWeapon: 'Phantom Scout Marksman Carbine',
    tacticalGear: 'Sonar Pulse Dart (Tag enemies through walls)',
    perk: 'Tracker (See enemy footprint trails)',
    armorRating: 2,
    mobilityRating: 5,
    difficulty: 'Medium'
  },
  {
    id: 'sniper',
    name: 'SNIPER',
    role: 'Long-Range Area Denial',
    primaryWeapon: 'Apex-90 Hyper-Velocity Railgun',
    tacticalGear: 'Claymore Disruptor (Anti-personnel mine)',
    perk: 'Ghost (Invisible to enemy UAVs and radar)',
    armorRating: 1,
    mobilityRating: 3,
    difficulty: 'Hard'
  },
  {
    id: 'support',
    name: 'SUPPORT',
    role: 'Heavy Defensive Anchor',
    primaryWeapon: 'Vulcan LMG (Sustained Suppression)',
    tacticalGear: 'Aegis Deployable Riot Barrier',
    perk: 'Scavenger (Resupply squad armor & bullets)',
    armorRating: 5,
    mobilityRating: 2,
    difficulty: 'Medium'
  }
];

export const MAPS: MapCampaign[] = [
  {
    id: 'neon_district',
    name: 'NEON DISTRICT',
    tagline: 'Cyber-Slums of the Undercity',
    imageAlt: 'Futuristic urban cityscape with neon high-rises and dark alleyways',
    duration: 'Out Now',
    locationCode: 'SECTOR-07'
  },
  {
    id: 'arctic_fist',
    name: 'ARCTIC FIST',
    tagline: 'Deep Tundra Research Repository',
    imageAlt: 'Frozen mountains with military bases under a snowstorm',
    duration: 'Drops Tomorrow',
    locationCode: 'ANTARCTICA-B3'
  },
  {
    id: 'orbital_ring',
    name: 'HELIOS STATION',
    tagline: 'Zero-G Upper Atmosphere Colony',
    imageAlt: 'Breathtaking space station viewing deck overlooking Earth',
    duration: 'Season 3 Active',
    locationCode: 'LOW-EARTH-ORBIT'
  }
];

export const BOTTOM_STATS: BottomStat[] = [
  {
    label: 'WEAPONS',
    value: '250+',
    description: 'Custom configurations'
  },
  {
    label: 'MAPS',
    value: '18+',
    description: 'Dynamic battlefields'
  },
  {
    label: 'MODES',
    value: '7',
    description: 'Endless configurations'
  },
  {
    label: 'POSSIBILITIES',
    value: '∞',
    description: 'Procedural sandbox'
  }
];
