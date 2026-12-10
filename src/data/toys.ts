export type ToyId = 'snowglobe' | 'musicbox' | 'fireworks' | 'polarbear';

export interface DigitalToy {
  id: ToyId;
  name: string;
  shortLabel: string;
  emoji: string;
  desc: string;
  badgeColor: string;
}

export const DIGITAL_TOYS: DigitalToy[] = [
  {
    id: 'snowglobe',
    name: 'Shake-It 3D Crystal Snowglobe',
    shortLabel: 'Snowglobe',
    emoji: '🔮',
    desc: 'Swirls enchanted snow & chimes whenever you shake it!',
    badgeColor: '#2EF2C9',
  },
  {
    id: 'musicbox',
    name: 'North Pole Music Box',
    shortLabel: 'Music Box',
    emoji: '🎵',
    desc: 'Plays 3 classic Christmas melodies with dancing reindeer.',
    badgeColor: '#FFC83D',
  },
  {
    id: 'fireworks',
    name: 'Sky Fireworks Cannon',
    shortLabel: 'Fireworks',
    emoji: '🎆',
    desc: 'Launches colorful North Pole fireworks across the sky!',
    badgeColor: '#FF5D9E',
  },
  {
    id: 'polarbear',
    name: 'Talking Polar Bear Plush',
    shortLabel: 'Polar Bear',
    emoji: '🐻‍❄️',
    desc: 'Tells silly North Pole jokes & sends giant snowy hugs!',
    badgeColor: '#4CC9F0',
  },
];

export const KID_GIFT_PROMPTS = [
  "You made Santa's Nice List because...",
  'Wishing you the biggest snow day ever!',
  'Tap all your North Pole toys below to play!',
];
