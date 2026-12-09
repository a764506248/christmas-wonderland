export type DoorRewardType = 'wallpaper' | 'coupon' | 'story' | 'effect';
export type DoorPattern = 'dots' | 'stripes' | 'stars' | 'plaid';
export type DoorIllustration =
  | 'penguin'
  | 'reindeer'
  | 'gingerbread'
  | 'snowglobe'
  | 'cocoa'
  | 'tree';

export interface CalendarDoor {
  id: number;
  title: string;
  subtitle: string;
  type: DoorRewardType;
  message: string;
  sticker: string;
  boxColor: string;
  accentColor: string;
  pattern: DoorPattern;
  illustration: DoorIllustration;
  redeemDropId?: 'cup' | 'candle' | 'socks' | 'cocoa';
  effectAction?: 'blizzard' | 'aurora' | 'fireworks';
}

export const CALENDAR_DOORS: CalendarDoor[] = [
  {
    id: 1,
    title: 'First Snowfall Cocoa',
    subtitle: 'Dec 1 · Opening Day Keepsake',
    type: 'story',
    message:
      'Welcome to JollyCo Holiday Wonderland! Captain Barnaby just strapped on his retro ski goggles and fired up the Turbo Sleigh for 24 days of surprises.',
    sticker: '❄️',
    boxColor: '#E62E3D',
    accentColor: '#FFC83D',
    pattern: 'plaid',
    illustration: 'penguin',
  },
  {
    id: 2,
    title: 'Northern Lights Postcard',
    subtitle: 'Dec 2 · Collectible Art Card',
    type: 'wallpaper',
    message:
      'Download this North Pole postcard! May every star twinkling above your roof bring extra warmth and wonder to your winter.',
    sticker: '🌟',
    boxColor: '#143A52',
    accentColor: '#2EF2C9',
    pattern: 'stars',
    illustration: 'snowglobe',
  },
  {
    id: 3,
    title: 'Unlock Gingerbear Candle',
    subtitle: 'Dec 3 · Free In-App Drop Unlock',
    type: 'coupon',
    message:
      'Fresh out of the North Pole oven! Claim below to unlock the Gingerbear Spice Candle for FREE in the Holiday Drops showcase & add it to your Gift Bag.',
    sticker: '🍪',
    boxColor: '#D97724',
    accentColor: '#FFF6E5',
    pattern: 'dots',
    illustration: 'gingerbread',
    redeemDropId: 'candle',
  },
  {
    id: 4,
    title: 'Trigger North Pole Blizzard!',
    subtitle: 'Dec 4 · Interactive FX Unlock',
    type: 'effect',
    message:
      'Tap below to unleash double-density blizzard snow across the entire screen and turn the page into a snowglobe!',
    sticker: '🌨️',
    boxColor: '#1D4ED8',
    accentColor: '#E0FBFC',
    pattern: 'stripes',
    illustration: 'snowglobe',
    effectAction: 'blizzard',
  },
  {
    id: 5,
    title: 'Turbo Reindeer Pit-Stop',
    subtitle: 'Dec 5 · Toy-Shop Dispatch',
    type: 'story',
    message:
      'Dasher & Rudolph stopped by the peppermint fueling station for extra carrot-cake energy before tonight’s sleigh run.',
    sticker: '🦌',
    boxColor: '#7209B7',
    accentColor: '#FFC83D',
    pattern: 'stars',
    illustration: 'reindeer',
  },
  {
    id: 6,
    title: 'Unlock Hot Cocoa Tin',
    subtitle: 'Dec 6 · Free In-App Drop Unlock',
    type: 'coupon',
    message:
      'Warm up your winter! Claim below to unlock the Hot Cocoa Marshmallow Tin for FREE right inside our Holiday Drops showcase & add it to your Gift Bag.',
    sticker: '☕',
    boxColor: '#C1121F',
    accentColor: '#FFE5EC',
    pattern: 'dots',
    illustration: 'cocoa',
    redeemDropId: 'cocoa',
  },
  {
    id: 7,
    title: 'Starlight Pine Keepsake',
    subtitle: 'Dec 7 · Collectible Art Card',
    type: 'wallpaper',
    message:
      'The tallest spruce in Toy-Shop Square just lit up with 10,000 marquee bulbs. Save this keepsake card for your camera roll!',
    sticker: '🎄',
    boxColor: '#1B4332',
    accentColor: '#FFC83D',
    pattern: 'plaid',
    illustration: 'tree',
  },
  {
    id: 8,
    title: 'Aurora Storm Boost!',
    subtitle: 'Dec 8 · Interactive FX Unlock',
    type: 'effect',
    message:
      'Supercharge the Northern Lights! Activate Aurora Storm to flood the night sky with electric mint and candy-pink ribbons.',
    sticker: '🌌',
    boxColor: '#0077B6',
    accentColor: '#2EF2C9',
    pattern: 'stars',
    illustration: 'snowglobe',
    effectAction: 'aurora',
  },
  {
    id: 9,
    title: "Today's Special Drop — Dec 9",
    subtitle: 'Dec 9 · Today’s Featured Surprise',
    type: 'story',
    message:
      'Happy December 9th! Thanks for stopping by today. Don’t forget to launch a Turbo Sleigh Flyby and catch the falling gift rain!',
    sticker: '💌',
    boxColor: '#E62E3D',
    accentColor: '#FFC83D',
    pattern: 'stripes',
    illustration: 'penguin',
  },
  {
    id: 10,
    title: 'Unlock Mystery Crew Socks',
    subtitle: 'Dec 10 · Free In-App Drop Unlock',
    type: 'coupon',
    message:
      'Sweet peppermint vibes all week! Claim below to unlock Mystery Holiday Crew Socks for FREE in Holiday Drops & add them to your Gift Bag.',
    sticker: '🍬',
    boxColor: '#E63946',
    accentColor: '#FFFFFF',
    pattern: 'stripes',
    illustration: 'cocoa',
    redeemDropId: 'socks',
  },
  {
    id: 11,
    title: 'Fireside Cookie Bake-Off',
    subtitle: 'Dec 11 · North Pole Lore',
    type: 'story',
    message:
      'Gingerbear baked 400 cinnamon cookies in a single night while listening to classic holiday vinyl.',
    sticker: '🔥',
    boxColor: '#9C4221',
    accentColor: '#FFC83D',
    pattern: 'plaid',
    illustration: 'gingerbread',
  },
  {
    id: 12,
    title: 'Midnight Fireworks Show!',
    subtitle: 'Dec 12 · Halfway Celebration FX',
    type: 'effect',
    message:
      'Halfway to Christmas! Tap below to fire a multi-volley North Pole fireworks show across the entire sky.',
    sticker: '🎆',
    boxColor: '#5A189A',
    accentColor: '#FFC83D',
    pattern: 'stars',
    illustration: 'tree',
    effectAction: 'fireworks',
  },
  {
    id: 13,
    title: 'Crystal Snowglobe Town',
    subtitle: 'Dec 13 · Collectible Art Card',
    type: 'wallpaper',
    message:
      'Give the crystal dome a shake and watch glittering snow swirl over tiny glowing cottages.',
    sticker: '🔮',
    boxColor: '#1E40AF',
    accentColor: '#A8DADC',
    pattern: 'dots',
    illustration: 'snowglobe',
  },
  {
    id: 14,
    title: 'Unlock Polar Snowglobe Tumbler',
    subtitle: 'Dec 14 · Free In-App Drop Unlock',
    type: 'coupon',
    message:
      'Fan favorite unlocked! Claim below to unlock the Polar Snowglobe Tumbler for FREE in Holiday Drops & add it to your Gift Bag.',
    sticker: '🧦',
    boxColor: '#9B1B29',
    accentColor: '#FFE066',
    pattern: 'plaid',
    illustration: 'penguin',
    redeemDropId: 'cup',
  },
  {
    id: 15,
    title: 'Supersonic Sleigh Test',
    subtitle: 'Dec 15 · Toy-Shop Lore',
    type: 'story',
    message:
      'Barnaby upgraded the sleigh with twin aurora thrusters—now it leaves a golden stardust sonic boom!',
    sticker: '🛷',
    boxColor: '#143A52',
    accentColor: '#FFC83D',
    pattern: 'stars',
    illustration: 'reindeer',
  },
  {
    id: 16,
    title: 'Spiced Apple Pie Recipe',
    subtitle: 'Dec 16 · Collectible Recipe Card',
    type: 'wallpaper',
    message:
      'Gingerbear’s secret recipe: Honeycrisp apples, brown butter, cinnamon stick, and a pinch of nutmeg.',
    sticker: '🥧',
    boxColor: '#B55336',
    accentColor: '#FFF6E5',
    pattern: 'dots',
    illustration: 'gingerbread',
  },
  {
    id: 17,
    title: 'Whiteout Blizzard Mode',
    subtitle: 'Dec 17 · Interactive FX Unlock',
    type: 'effect',
    message:
      'Turn up the winter storm! Unleash swirling snowflakes across the entire JollyCo Wonderland.',
    sticker: '❄️',
    boxColor: '#0077B6',
    accentColor: '#90E0EF',
    pattern: 'stripes',
    illustration: 'snowglobe',
    effectAction: 'blizzard',
  },
  {
    id: 18,
    title: 'Unlock Gingerbear Candle Bonus',
    subtitle: 'Dec 18 · Free In-App Drop Unlock',
    type: 'coupon',
    message:
      'Gifts are twice as fun! Claim below to unlock the Gingerbear Spice Candle in Holiday Drops.',
    sticker: '🎁',
    boxColor: '#0D7A64',
    accentColor: '#FFFFFF',
    pattern: 'dots',
    illustration: 'cocoa',
    redeemDropId: 'candle',
  },
  {
    id: 19,
    title: 'Caroling on Candy Lane',
    subtitle: 'Dec 19 · North Pole Lore',
    type: 'story',
    message:
      'A hundred marquee lights flickered on tonight as the penguin brass band rehearsed their Christmas Eve encore.',
    sticker: '🔔',
    boxColor: '#D97706',
    accentColor: '#FFF3B0',
    pattern: 'stars',
    illustration: 'tree',
  },
  {
    id: 20,
    title: 'Aurora Express Ticket',
    subtitle: 'Dec 20 · Collectible Art Card',
    type: 'wallpaper',
    message:
      'Your golden boarding pass for the North Pole Express—save it as a festive lockscreen!',
    sticker: '🎫',
    boxColor: '#4338CA',
    accentColor: '#2EF2C9',
    pattern: 'plaid',
    illustration: 'reindeer',
  },
  {
    id: 21,
    title: 'Solstice Longest Night',
    subtitle: 'Dec 21 · Cozy Tradition',
    type: 'story',
    message:
      'Happy Winter Solstice! Pour a mug of hot cider, throw on fuzzy socks, and watch the aurora glow.',
    sticker: '🌙',
    boxColor: '#9D174D',
    accentColor: '#FFC83D',
    pattern: 'dots',
    illustration: 'cocoa',
  },
  {
    id: 22,
    title: 'Unlock Hot Cocoa Bonus',
    subtitle: 'Dec 22 · Free In-App Drop Unlock',
    type: 'coupon',
    message:
      'Need extra cocoa for Christmas Eve? Claim below to unlock the Hot Cocoa Marshmallow Tin in Holiday Drops!',
    sticker: '📦',
    boxColor: '#15803D',
    accentColor: '#FFF6E5',
    pattern: 'stripes',
    illustration: 'gingerbread',
    redeemDropId: 'cocoa',
  },
  {
    id: 23,
    title: 'Christmas Eve Eve Glow',
    subtitle: 'Dec 23 · Interactive FX Unlock',
    type: 'effect',
    message:
      'One sleep left! Ignite the Aurora Storm across the sky before tomorrow’s grand finale.',
    sticker: '✨',
    boxColor: '#480CA8',
    accentColor: '#2EF2C9',
    pattern: 'stars',
    illustration: 'penguin',
    effectAction: 'aurora',
  },
  {
    id: 24,
    title: 'Christmas Eve Grand Finale!',
    subtitle: 'Dec 24 · Ultimate Celebration',
    type: 'effect',
    message:
      'Merry Christmas from everyone at JollyCo! Hit the button below for a non-stop fireworks spectacular!',
    sticker: '🎅',
    boxColor: '#E62E3D',
    accentColor: '#FFC83D',
    pattern: 'plaid',
    illustration: 'tree',
    effectAction: 'fireworks',
  },
];
