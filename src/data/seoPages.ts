export interface SeoLandingConfig {
  slug: 'virtual-snowglobe' | 'christmas-music-box' | 'kids-christmas-games' | 'friends-advent-calendar';
  pill: string;
  h1: string;
  lead: string;
  primaryCtaLabel: string;
  primaryCtaTo: string;
  secondaryCtaLabel: string;
  secondaryCtaTo: string;
  highlights: Array<{
    emoji: string;
    title: string;
    body: string;
  }>;
  sections: Array<{
    heading: string;
    text: string;
  }>;
}

export const SEO_LANDING_PAGES: Record<SeoLandingConfig['slug'], SeoLandingConfig> = {
  'virtual-snowglobe': {
    slug: 'virtual-snowglobe',
    pill: 'CHRISTMASGIFTBOX DIGITAL TOY',
    h1: 'SNOW GLOBE ONLINE — CHRISTMASGIFTBOX',
    lead: 'Shake an enchanted North Pole crystal snow globe (a free virtual snowglobe) inside your ChristmasGiftBox—swirling snow, cozy cabin lights, and festive chimes, with no app download.',
    primaryCtaLabel: 'PLAY DEMO SNOWGLOBE NOW',
    primaryCtaTo: '/gift/JOLLY-8K3P9',
    secondaryCtaLabel: 'PACK IN A GIFT BOX',
    secondaryCtaTo: '/create',
    highlights: [
      {
        emoji: '🔮',
        title: 'Tap & Shake Magic',
        body: 'Kids can shake the crystal dome anytime to swirl glowing snowflakes and trigger gentle holiday chimes.',
      },
      {
        emoji: '📱',
        title: 'Works on Any Screen',
        body: 'Runs smoothly in Safari, Chrome, iPad, and desktop browsers—zero installation or account needed.',
      },
      {
        emoji: '🎁',
        title: 'Share Inside a Gift Box',
        body: 'Include the Crystal Snowglobe inside a personalized Christmas gift link with your child’s name.',
      },
    ],
    sections: [
      {
        heading: 'How to Play the Snow Globe / Snowglobe Online',
        text: 'Open any JOLLYCO gift room or try our instant demo for Leo, scroll to the Interactive Toy Playroom, and tap Shake Snowglobe. Each tap swirls animated snow and plays festive bell chimes. This interactive snow globe runs in the browser with no download.',
      },
      {
        heading: 'Send a Personalized Snowglobe Gift to Grandkids & Family',
        text: 'Looking for a thoughtful long-distance holiday surprise? Use the Gift Builder to add the Crystal Snowglobe, write a custom North Pole postcard, and text the private link in 30 seconds.',
      },
    ],
  },
  'christmas-music-box': {
    slug: 'christmas-music-box',
    pill: 'CHRISTMASGIFTBOX AUDIO TOY',
    h1: 'FREE CHRISTMAS MUSIC BOX — CHRISTMASGIFTBOX',
    lead: 'Play classic holiday melodies including Jingle Bells, We Wish You a Merry Christmas, and Deck the Halls inside your ChristmasGiftBox North Pole music box.',
    primaryCtaLabel: 'LISTEN IN DEMO GIFT ROOM',
    primaryCtaTo: '/gift/JOLLY-8K3P9',
    secondaryCtaLabel: 'SEND MUSIC BOX GIFT',
    secondaryCtaTo: '/create',
    highlights: [
      {
        emoji: '🎵',
        title: '3 Classic Holiday Tunes',
        body: 'Switch between cheerful Web Audio melodies crafted for cozy family evenings and classroom fun.',
      },
      {
        emoji: '🧸',
        title: 'Kid-Safe & No Sign-Up',
        body: 'No playlists to manage, no subscriptions, and no app store downloads—just tap a song to play.',
      },
      {
        emoji: '💌',
        title: 'Pair With a Holiday Postcard',
        body: 'Wrap the North Pole Music Box with a custom message and share it with nieces, nephews, or students.',
      },
    ],
    sections: [
      {
        heading: 'Why Families Love an Online Christmas Music Box',
        text: 'Instant browser audio makes it easy for parents, teachers, and grandparents to bring holiday cheer to any tablet or laptop during December storytime or gift unboxing.',
      },
      {
        heading: 'Combine Music With Daily Advent Surprises',
        text: 'Visit our 24-Day Advent Chalet to unlock daily illustrated keepsakes while background Christmas melodies play softly.',
      },
    ],
  },
  'kids-christmas-games': {
    slug: 'kids-christmas-games',
    pill: 'CHRISTMASGIFTBOX HOLIDAY FUN',
    h1: 'KIDS CHRISTMAS GAMES — CHRISTMASGIFTBOX',
    lead: 'Catch falling gifts from Santa’s Turbo Sleigh, launch North Pole fireworks, boop Barnaby the Talking Bear, and unwrap 24 Advent doors on ChristmasGiftBox.',
    primaryCtaLabel: 'OPEN 24-DAY ADVENT CHALET',
    primaryCtaTo: '/calendar',
    secondaryCtaLabel: 'CREATE A KIDS GIFT BOX',
    secondaryCtaTo: '/create',
    highlights: [
      {
        emoji: '🛷',
        title: 'Santa Turbo Sleigh Catch',
        body: 'Watch Santa’s sleigh fly across the starry sky and tap falling gift boxes to fill your Sleigh Gift Bag.',
      },
      {
        emoji: '🎆',
        title: 'Sky Fireworks & Talking Bear',
        body: 'Launch colorful peppermint fireworks and tap Barnaby Bear for silly North Pole winter jokes.',
      },
      {
        emoji: '🎄',
        title: '24-Day Advent Chalet',
        body: 'Open a new illustrated Christmas door every day and unlock blizzard and aurora visual effects.',
      },
    ],
    sections: [
      {
        heading: 'Safe Browser Christmas Games With No Account Required',
        text: 'Every activity on JOLLYCO is designed for US families and kids—no login walls, no downloads, and full mobile responsiveness on phones and tablets.',
      },
      {
        heading: 'Turn Holiday Games Into a Shareable Gift',
        text: 'Instead of a plain text message, pack these interactive toys into a custom gift link with the child’s name and let family members leave cheer notes on their page.',
      },
    ],
  },
  'friends-advent-calendar': {
    slug: 'friends-advent-calendar',
    pill: 'CHRISTMASGIFTBOX FRIENDS EDITION',
    h1: 'FRIENDS ADVENT CALENDAR ONLINE — CHRISTMASGIFTBOX',
    lead: 'Create a free friends advent calendar & personalized ChristmasGiftBox link—unwrap 24 illustrated doors together, leave cheer notes, and play festive web toys.',
    primaryCtaLabel: 'OPEN 24-DAY ADVENT CHALET',
    primaryCtaTo: '/calendar',
    secondaryCtaLabel: 'CREATE SHAREABLE GIFT LINK',
    secondaryCtaTo: '/create',
    highlights: [
      {
        emoji: '🎁',
        title: 'Share One Link With Friends',
        body: 'Generate a private ChristmasGiftBox link in seconds and send it in group chats or family texts.',
      },
      {
        emoji: '💌',
        title: 'Group Cheer & Wishes',
        body: 'Friends and relatives can post holiday notes inside the gift room while everyone counts down to Dec 25.',
      },
      {
        emoji: '✨',
        title: '24 Interactive Doors',
        body: 'Unlock daily keepsakes, blizzard mode, aurora skies, and fireworks—100% free with no app.',
      },
    ],
    sections: [
      {
        heading: 'How to Share a Friends Advent Calendar on ChristmasGiftBox',
        text: 'Pick a chalet theme on the home page or open the Gift Builder, pack up to 3 playable toys, and copy your JOLLY-XXXXX link. Friends can open daily doors or add cheer cards on your page.',
      },
      {
        heading: 'Why Online Friends Advent Calendars Are Trending',
        text: 'Even when friends and family live miles apart, a shared virtual Advent calendar gives everyone a fun daily reason to check in, play Christmas music, and celebrate December together.',
      },
    ],
  },
};
