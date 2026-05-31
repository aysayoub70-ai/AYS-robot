export interface GameMode {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  players: string;
  intensity: 'Brutal' | 'Tactical' | 'Survival';
}

export interface SoldierClass {
  id: string;
  name: string;
  role: string;
  primaryWeapon: string;
  tacticalGear: string;
  perk: string;
  armorRating: number; // 1 to 5 stars
  mobilityRating: number; // 1 to 5 stars
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface MapCampaign {
  id: string;
  name: string;
  tagline: string;
  imageAlt: string;
  duration: string;
  locationCode: string;
}

export interface BottomStat {
  label: string;
  value: string;
  description: string;
}
