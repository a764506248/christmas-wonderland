export type RarityTier = 'common' | 'rare' | 'legendary';

export interface SleighGiftItem {
  id: string;
  name: string;
  emoji: string;
  rarity: RarityTier;
  desc: string;
  promoCode?: string;
}

export interface CaughtGiftRecord extends SleighGiftItem {
  caughtAt: string;
  uid: string;
}

export const SLEIGH_GIFT_POOL: SleighGiftItem[] = [
  {
    id: 'plush',
    name: 'Mini Polar Bear Plush',
    emoji: '🧸',
    rarity: 'common',
    desc: 'A pocket-sized Barnaby polar bear wearing retro ski goggles.',
  },
  {
    id: 'cocoa-pass',
    name: 'Peppermint Hot Cocoa Pass',
    emoji: '☕',
    rarity: 'common',
    desc: 'Redeemable for one extra-marshmallow mug at North Pole Cafe.',
  },
  {
    id: 'socks',
    name: 'Cozy Reindeer Crew Socks',
    emoji: '🧦',
    rarity: 'common',
    desc: 'Toasty wool-blend socks knitted by JollyCo Toy-Shop elves.',
  },
  {
    id: 'cookies',
    name: 'Gingerbread Cookie Tin',
    emoji: '🍪',
    rarity: 'common',
    desc: 'Warm spiced molasses cookies fresh from Gingerbear’s oven.',
  },
  {
    id: 'stickers',
    name: 'North Pole Sticker Pack',
    emoji: '✨',
    rarity: 'common',
    desc: 'Holographic sleigh, aurora & reindeer vinyl stickers.',
  },
  {
    id: 'snowglobe-badge',
    name: 'Crystal Snowglobe Badge',
    emoji: '🔮',
    rarity: 'rare',
    desc: 'A shimmering collectible enamel pin from Toy-Shop Square.',
  },
  {
    id: 'sleigh-pin',
    name: 'Golden Turbo Sleigh Pin',
    emoji: '🛷',
    rarity: 'rare',
    desc: 'Limited edition gold-plated supersonic sleigh pin.',
  },
  {
    id: 'code-10',
    name: '$10 Off Drop Code',
    emoji: '🎟️',
    rarity: 'rare',
    desc: 'Take $10 off any Limited Holiday Drop in the JollyCo shop!',
    promoCode: 'SLEIGH10',
  },
  {
    id: 'vip-25',
    name: 'VIP 25% Off Aurora Pass',
    emoji: '🌟',
    rarity: 'legendary',
    desc: 'Ultra-rare golden ticket for 25% off your entire holiday haul!',
    promoCode: 'AURORA25',
  },
  {
    id: 'crown',
    name: 'Golden Fireworks Crown',
    emoji: '👑',
    rarity: 'legendary',
    desc: 'The rarest treasure from Santa’s Turbo Sleigh—pure North Pole royalty!',
  },
];

export function rollRandomSleighGift(): SleighGiftItem {
  const roll = Math.random();
  const targetRarity: RarityTier = roll < 0.6 ? 'common' : roll < 0.88 ? 'rare' : 'legendary';
  const candidates = SLEIGH_GIFT_POOL.filter((g) => g.rarity === targetRarity);
  return candidates[(Math.random() * candidates.length) | 0] || SLEIGH_GIFT_POOL[0];
}
