import { CALENDAR_DOORS, type CalendarDoor } from './calendarDoors';

export interface DoorEnrichment {
  howToPlay: string;
  storyExtra: string;
  parentNote: string;
}

const DOOR_ENRICHMENTS: Record<number, DoorEnrichment> = {
  1: {
    howToPlay:
      'Tap Unwrap Day 1 Magic to trigger the opening-day snowfall confetti burst, then scroll to the Advent Chalet to track your December 1st progress.',
    storyExtra:
      'December 1st marks the official start of the 24-day North Pole countdown. Captain Barnaby checks the sleigh runners, warms up the cocoa kettles, and logs every child on the Nice List.',
    parentNote:
      'Start a calm bedtime tradition by opening one virtual door together each evening before storytime.',
  },
  2: {
    howToPlay:
      'Open Day 2 to preview the emerald and gold Northern Lights postcard, then save the keepsake card PNG or share the countdown with grandparents.',
    storyExtra:
      'High above the North Pole workshop, December aurora ribbons glow brightest on clear frosty nights, guiding Santa’s scout reindeer as they map roof-top landing zones.',
    parentNote:
      'Kids love collecting the daily keepsake art cards—save them in a shared family album.',
  },
  3: {
    howToPlay:
      'Tap Unwrap Day 3 to claim the Gingerbread Bear Keepsake and add it to your free Sleigh Gift Bag collection.',
    storyExtra:
      'Mrs. Claus’s bakery runs around the clock in early December, dusting warm molasses bear cookies with cinnamon sugar and vanilla glaze for the elves’ afternoon break.',
    parentNote:
      'Pair this virtual door with a real weekend cookie-baking afternoon at home.',
  },
  4: {
    howToPlay:
      'Click the Day 4 magic button to launch Blizzard Mode across the screen and watch gentle snowflakes swirl over the North Pole sky.',
    storyExtra:
      'The North Pole Snow Globe Machine spins up its first winter flurry on December 4th, blanketing Toy-Shop Square in crisp powder ideal for sleigh practice.',
    parentNote:
      'You can pause or replay snow and particle animations anytime using the Pause FX toggle in the top bar.',
  },
  5: {
    howToPlay:
      'Read Dasher’s December 5th logbook entry, then hop over to the Gift Box Builder if you want to send a personalized reindeer postcard to a child.',
    storyExtra:
      'Dasher’s turbo harness gets a fresh coat of sleigh-bell polish today. Even the youngest reindeer calves line up along the runway to watch takeoff drills.',
    parentNote:
      'Ask your child which reindeer name they remember most and include it in their custom holiday card.',
  },
  6: {
    howToPlay:
      'Unwrap Day 6 to add the Hot Cocoa Marshmallow collectible to your Sleigh Gift Bag and celebrate cozy December warmth.',
    storyExtra:
      'At the North Pole Cocoa Bar, every mug gets a double scoop of peppermint-swirl marshmallows before the toy-makers head back to wrapping wooden trains.',
    parentNote:
      'This free digital collectible requires no account or purchase—everything unlocks right inside the browser.',
  },
  7: {
    howToPlay:
      'Celebrate Day 7 by admiring the Starlight Pine keepsake and turning on classic Christmas melodies in the top-bar music player.',
    storyExtra:
      'Ten thousand warm marquee bulbs flicker to life on the tallest spruce in Toy-Shop Square on December 7th, visible from miles away across the Arctic tundra.',
    parentNote:
      'Try playing Silent Night or Jingle Bells from the built-in music box while kids explore the calendar.',
  },
  8: {
    howToPlay:
      'Trigger Day 8 to activate Aurora Storm Mode and paint the night sky with shimmering mint, gold, and candy-pink northern lights.',
    storyExtra:
      'On December 8th, solar winds meet the Arctic sky in a rare emerald-and-rose ribbon dance that powers the workshop’s festive lantern towers.',
    parentNote:
      'Great for winding down—kids enjoy watching the aurora colors shift gently across the screen.',
  },
  9: {
    howToPlay:
      'Celebrate Day 9 by launching a Turbo Sleigh Flyby and catching falling gift boxes in mid-air to grow your Sleigh Gift Bag.',
    storyExtra:
      'December 9th is mid-season test-flight day! Santa’s Turbo Sleigh loops over the rooftops dropping bonus wrapped parcels for sharp-eyed kids below.',
    parentNote:
      'Day 9 marks over a third of the countdown complete—only 16 days remain until Christmas Day!',
  },
  10: {
    howToPlay:
      'Open Day 10 to unlock the Candy-Cane Tumbler collectible and inspect your growing Sleigh Gift Bag treasures.',
    storyExtra:
      'In Candy-Cane Alley, peppermint boilers twist red-and-white sugar stripes into giant archways while elves pack insulated cocoa tumblers.',
    parentNote:
      'All collectibles are digital keepsakes—safe for kids with zero checkout or payment prompts.',
  },
  11: {
    howToPlay:
      'Read Day 11’s cozy fireplace dispatch, then try packing a custom online gift box with Barnaby Bear’s silly North Pole jokes.',
    storyExtra:
      'Inside the Timber Chalet, oak logs crackle beside stacks of freshly painted sleds while Barnaby Bear rehearses his best snowman riddles.',
    parentNote:
      'Send a personalized gift link to cousins or classmates to keep everyone connected during winter break.',
  },
  12: {
    howToPlay:
      'Tap Day 12 to launch Grand Fireworks across the North Pole sky and celebrate reaching the halfway mark of Advent!',
    storyExtra:
      'Halfway to Christmas Eve! The North Pole pyrotechnics elves send peppermint-red and starlight-gold rockets soaring above the snowy pines.',
    parentNote:
      'Day 12 is the halfway milestone—visit the Christmas Countdown page to check the exact hours left.',
  },
  13: {
    howToPlay:
      'Unwrap Day 13 to view the Crystal Snowglobe postcard, or open a gift room to shake the interactive Crystal Snowglobe toy.',
    storyExtra:
      'Every snowglobe in the workshop holds a tiny winter cabin dusted with enchanted glitter that swirls faster whenever kids give it a shake.',
    parentNote:
      'The interactive snowglobe toy works with both mouse clicks and mobile touch taps.',
  },
  14: {
    howToPlay:
      'Claim Day 14’s Holiday Crew Socks digital badge and add another cozy North Pole keepsake to your Gift Bag.',
    storyExtra:
      'Knitting elves finish six festive patterns of wool-blend winter socks on December 14th—striped peppermint, starry midnight, and gingerbread plaid.',
    parentNote:
      'Kids can compare how many rare and legendary treasures they have caught from the flying sleigh.',
  },
  15: {
    howToPlay:
      'Read Day 15’s Sleigh Hangar inspection report and check out the Golden Turbo Sleigh collectible details.',
    storyExtra:
      'Chief Mechanic Elf runs a 24-point check on the Turbo Sleigh runners, polished brass bells, and starlight navigation compass.',
    parentNote:
      'Halfway through December, remind kids to check back daily so they don’t miss a single door.',
  },
  16: {
    howToPlay:
      'Open Day 16 to read the Bakery Dispatch and share a warm holiday wish with family members.',
    storyExtra:
      'Three hundred trays of gingerbread stars and cinnamon trees cool on wooden racks today, filling the entire North Pole village with sweet spice.',
    parentNote:
      'Use the custom gift room’s family cheer board so aunts and uncles can leave short notes for kids.',
  },
  17: {
    howToPlay:
      'Trigger Day 17’s Snowglobe Swirl to summon a gentle winter flurry across the screen.',
    storyExtra:
      'Just eight days remain until Christmas Day! Fresh snowdrifts pile against the workshop windows as gift-wrapping teams hit top speed.',
    parentNote:
      'On mobile phones, the entire calendar scales cleanly without horizontal scrolling.',
  },
  18: {
    howToPlay:
      'Unwrap Day 18’s Mystery Gift Pin keepsake and celebrate entering the final week before Christmas!',
    storyExtra:
      'Seven days to go! The Ribbon & Bow Guild unveils a shimmering mystery enamel pin shaped like a golden-tied parcel.',
    parentNote:
      'This is a great week to create personalized gift box links for out-of-town relatives.',
  },
  19: {
    howToPlay:
      'Open Day 19 to tune in to the Jingle Bell Orchestra story and play all three built-in Christmas songs.',
    storyExtra:
      'Rehearsal begins in the Music Hall as brass bells, chimes, and music-box gears play Jingle Bells, We Wish You a Merry Christmas, and Silent Night.',
    parentNote:
      'Use the skip button next to Play Music in the navigation bar to cycle through all three holiday tracks.',
  },
  20: {
    howToPlay:
      'Unwrap Day 20’s Midnight Express Keepsake Card depicting the glowing North Pole train.',
    storyExtra:
      'Five days left! The Midnight Express puffs golden steam past snow-covered firs, carrying last-minute letters straight to Santa’s desk.',
    parentNote:
      'Save or bookmark your child’s favorite door URLs so they can revisit them anytime.',
  },
  21: {
    howToPlay:
      'Read Day 21’s Winter Solstice dispatch on the longest, coziest night of the year at the North Pole.',
    storyExtra:
      'On December 21st, the Arctic sky stays velvety dark all day, letting the northern lights and marquee bulbs shine brighter than ever.',
    parentNote:
      'A wonderful evening to dim the lights, play Silent Night, and count down the final four days.',
  },
  22: {
    howToPlay:
      'Read Day 22’s Packing Station update and try creating a custom gift box for a friend or sibling.',
    storyExtra:
      'Gold foil ribbons, frosted stickers, and handwritten postcards fly onto thousands of parcels as the packing elves finish the final checklists.',
    parentNote:
      'Every custom gift room link is marked noindex so search engines never list a child’s private page.',
  },
  23: {
    howToPlay:
      'Open Day 23 to read the Christmas Eve-Eve flight-plan story and test your reflexes catching sleigh gifts.',
    storyExtra:
      'Twas the night before Christmas Eve! Sleigh harnesses are buckled, hot cocoa thermoses are filled, and Barnaby Bear waves from the runway.',
    parentNote:
      'Only two sleeps left—check the live Christmas Countdown page for the exact hours remaining.',
  },
  24: {
    howToPlay:
      'Tap Day 24’s Grand Finale magic button to unleash our biggest North Pole fireworks celebration for Christmas Eve!',
    storyExtra:
      'Christmas Eve has arrived! All 24 Advent doors are open, Santa’s Turbo Sleigh lifts off into the starry sky, and wishes glow across the world.',
    parentNote:
      'Thank you for sharing the countdown with ChristmasGiftBox—wishing your family a warm and joyful Christmas!',
  },
};

export function getDoorEnrichment(id: number): DoorEnrichment {
  return DOOR_ENRICHMENTS[id] ?? DOOR_ENRICHMENTS[1];
}

export function getRelatedDoors(door: CalendarDoor): CalendarDoor[] {
  const pool = CALENDAR_DOORS.filter((d) => d.type === door.type && d.id !== door.id);
  if (pool.length <= 2) return pool;
  const start = door.id % pool.length;
  return [pool[start], pool[(start + 1) % pool.length]];
}
