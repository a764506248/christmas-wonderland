import type { ThemeId } from '../composables/useCelebration';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  emoji: string;
  swatch: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  { id: 'aurora', label: 'Northern Lights', emoji: '🌌', swatch: '#2EF2C9' },
  { id: 'gingerbread', label: 'Gingerbread', emoji: '🍪', swatch: '#F4A261' },
  { id: 'candy', label: 'Candy Cane', emoji: '🍬', swatch: '#FF5D9E' },
  { id: 'royal', label: 'Velvet Gold', emoji: '👑', swatch: '#FFC83D' },
];

export interface GiftProduct {
  id: string;
  name: string;
  tag: string;
  price: string;
  desc: string;
  boxColor: string;
  ribbonColor: string;
  icon: string;
}

export const GIFT_PRODUCTS: GiftProduct[] = [
  {
    id: 'cup',
    name: 'Polar Snowglobe Tumbler',
    tag: 'FAN FAVE',
    price: '$28',
    desc: 'Double-walled insulated tumbler with a swirling glitter snowglobe lid.',
    boxColor: '#143A52',
    ribbonColor: '#FF5D9E',
    icon: '🥤',
  },
  {
    id: 'candle',
    name: 'Gingerbear Spice Candle',
    tag: 'LIMITED',
    price: '$24',
    desc: 'Warm molasses, toasted cinnamon, and vanilla bean soy-wax blend.',
    boxColor: '#9C4221',
    ribbonColor: '#FFC83D',
    icon: '🕯️',
  },
  {
    id: 'socks',
    name: 'Mystery Holiday Crew Socks',
    tag: 'MYSTERY',
    price: '$16',
    desc: 'Ultra-plush combed cotton blind-bagged in 1 of 6 festive patterns.',
    boxColor: '#5A189A',
    ribbonColor: '#2EF2C9',
    icon: '🧦',
  },
  {
    id: 'cocoa',
    name: 'Hot Cocoa Marshmallow Tin',
    tag: 'NEW DROP',
    price: '$22',
    desc: 'Rich Dutch-process cocoa with peppermint-swirl mini marshmallows.',
    boxColor: '#E62E3D',
    ribbonColor: '#FFC83D',
    icon: '☕',
  },
];

export const WISH_STICKERS = ['🎄', '⛄', '🎁', '🦌', '🍪', '❄️', '🔔', '✨'];

export const WISH_PROMPTS = [
  'My #1 wish for 2027 is...',
  'Shoutout to my favorite person...',
  'Best snow day memory ever...',
  'Sending North Pole magic to...',
];

export type WishWrapStyle = 'classic' | 'gold' | 'frosted' | 'aurora';

export const WISH_WRAP_STYLES: { id: WishWrapStyle; label: string; badge: string }[] = [
  { id: 'classic', label: 'Classic', badge: 'Paper' },
  { id: 'gold', label: 'Gold Foil', badge: 'Shiny' },
  { id: 'frosted', label: 'Frosted', badge: 'Ice' },
  { id: 'aurora', label: 'Holo', badge: 'Glow' },
];

export interface WishItem {
  id: string;
  author: string;
  sticker: string;
  text: string;
  wrapStyle: WishWrapStyle;
  likes: number;
  liked?: boolean;
  createdAt: string;
}

export const SEED_WISHES: WishItem[] = [
  {
    id: 'w-1',
    author: 'Maya K., Chicago',
    sticker: '🎄',
    text: 'My #1 wish for 2027 is more cozy snow days, hot cocoa, and road trips with my best friends!',
    wrapStyle: 'gold',
    likes: 24,
    createdAt: '2h ago',
  },
  {
    id: 'w-2',
    author: 'Liam T., Austin',
    sticker: '⛄',
    text: 'Shoutout to my favorite person, Mom, for baking 400 gingerbread cookies every December!',
    wrapStyle: 'aurora',
    likes: 19,
    createdAt: '4h ago',
  },
  {
    id: 'w-3',
    author: 'Chloe R., Seattle',
    sticker: '🎁',
    text: 'Sending North Pole magic to everyone working retail this holiday season. You’re the real MVPs!',
    wrapStyle: 'frosted',
    likes: 42,
    createdAt: 'Yesterday',
  },
  {
    id: 'w-4',
    author: 'Noah P., Boston',
    sticker: '✨',
    text: 'Can’t wait to unwrap Day 9 and grab that Polar Snowglobe Tumbler! Pure holiday magic.',
    wrapStyle: 'gold',
    likes: 15,
    createdAt: 'Yesterday',
  },
  {
    id: 'w-5',
    author: 'Ava M., Brooklyn',
    sticker: '❄️',
    text: 'Wishing for a white Christmas in NYC and endless peppermint hot cocoa!',
    wrapStyle: 'classic',
    likes: 31,
    createdAt: '2d ago',
  },
  {
    id: 'w-6',
    author: 'Ethan W., Denver',
    sticker: '🦌',
    text: 'Caught 12 falling gifts from the Turbo Sleigh already—this hero animation is wild!',
    wrapStyle: 'aurora',
    likes: 27,
    createdAt: '3d ago',
  },
];
