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

export interface DoorActivity {
  familyActivity: string;
  countdownTip: string;
}

/**
 * Per-door content appended after the original door copy for content depth.
 * Each entry is written for that specific day's story, reward, or effect.
 */
const DOOR_ACTIVITIES: Record<number, DoorActivity> = {
  1: {
    familyActivity: "Warm two mugs of cocoa and let your child name the 'first snowfall' in today's story. Give them three slips of paper and ask for three things they would like your family to do together before Christmas Eve. Fold the slips into an envelope labelled Day 1 and put it somewhere visible, such as on the fridge. The whole activity takes about five minutes, needs no baking, and ends with the child in charge of the story rather than the screen. Read Captain Barnaby's opening line aloud once before you close the tab.",
    countdownTip: "December 1 is the day the habit is set, so attach the door to something that already happens every evening: after dinner, after teeth-brushing, or just before a bedtime story. Bookmark the calendar on the device you actually use, not on a laptop that stays in another room. If the first evening gets missed, do not open two doors to catch up. Start from today's date and let the rhythm begin properly on the second attempt.",
  },
  2: {
    familyActivity: "Lay a sheet of dark paper on the table and hand over green, blue, and yellow crayons. Ask your child to copy the colours from the Northern Lights postcard on the screen, then add one thing the aurora is shining over - a house, a pine tree, or a reindeer. Turn the drawing into a real postcard by writing one sentence on the back for a relative who lives somewhere else, and take a photo to send. Save the digital card alongside the drawing so the collection has both a screen version and a paper one.",
    countdownTip: "Day 2 is where a new routine usually either sticks or quietly disappears. If yesterday's chosen time already felt awkward, change it now rather than forcing it for another three weeks. Five minutes after breakfast works better for some families than a bedtime slot. Start a shared album or a simple folder for the collectible art cards today, because by the second week there will be enough of them that a child enjoys seeing the set grow.",
  },
  3: {
    familyActivity: "Today's reward is a bakery unlock, so bring the North Pole bakery into the kitchen without turning on the oven. Set out three small bowls with cinnamon, vanilla sugar, and a piece of orange peel. Let your child close their eyes, smell each one, and guess what it is. Then ask them to invent the name of the cookie Mrs Claus is baking in the story and describe what it looks like. The game takes five minutes, uses whatever is already in the cupboard, and gives the unlock a real-world moment to attach to.",
    countdownTip: "Unlock doors are tempting to tap on a child's behalf, especially when an adult is holding the phone. Hand the device over and let them press the button themselves; the small act of opening is the whole point of the calendar. If your family is collecting the unlocks, draw a simple 24-square grid today and let your child mark each one as it arrives. The grid doubles as a visual record of how far the countdown has come.",
  },
  4: {
    familyActivity: "Blizzard day is a good excuse to compare the screen with the actual sky. Look out of the window together and describe today's weather in three words, then draw it on a piece of paper. Tear a few cotton balls into 'snowflakes' and tape them to the glass, counting how many fit along the bottom edge. Finally, open the effect again and let your child press Pause FX once to stop the snow and once to restart it. Knowing they can stop the movement makes the animation much easier to enjoy.",
    countdownTip: "This is the first effects door, so it is worth checking how your child responds before assuming bigger is better. The Pause FX toggle in the top bar stops the particle effects without leaving the page, and music never autoplays with sound. Let your child control that toggle rather than an adult deciding for them. If the room is already busy or loud, open the illustrated story card first and save the blizzard for a calmer moment later in the evening.",
  },
  5: {
    familyActivity: "Turn two chairs into a reindeer pit-stop. Give your child the job of 'chief mechanic' and a three-item checklist: polish the sleigh bells, check the runway is clear, and tighten Dasher's harness. Set a three-minute timer and let them work through the list with whatever is at hand - a spoon as a wrench, a cushion as a toolbox. When the timer ends, ask them to retell Dasher's logbook entry in their own words. The activity is deliberately physical after four days of looking at a screen.",
    countdownTip: "By December 5 the novelty has worn off for most households, which makes this the most useful day to protect the routine. Do not add a separate alarm or a new reminder; instead bind the door to an existing daily action that never moves. Families who opened doors 'whenever we remembered' in the first four days often do better after switching to a fixed anchor such as the moment the dinner plates are cleared.",
  },
  6: {
    familyActivity: "Find an empty tin, jar, or small cardboard box and decorate it as the North Pole hot cocoa tin. Cut three slips of paper, write the name of each person at home on one, and drop them in. Tonight someone draws a name and that person chooses which mug everyone uses. It takes about five minutes, costs nothing, and turns a digital unlock into a tiny family tradition you can repeat on later cocoa days. Keep the tin on the table so it is easy to find again on December 22.",
    countdownTip: "Two unlock doors have now appeared close together, and a child may start treating them as a button to press rather than a day to notice. After the unlock, add one thirty-second offline action - naming the tin, choosing a mug, or drawing a square in the 24-day grid. Small physical follow-ups are what make individual doors memorable when the family looks back over the whole month on Christmas Eve.",
  },
  7: {
    familyActivity: "Switch off the main light and shine a torch at the wall to make a 'starlight pine' with your hands. Count how many triangles your child can spot in the shadow, then look at the collectible art card on the screen and hunt for the same shapes there. If you have a pine branch, a sprig of herb, or even a fork, try a second shadow and compare the two. End by turning the light back on and putting the card into the album you started on Day 2.",
    countdownTip: "Day 7 is the first Sunday of the countdown for many families, and weekends are where fixed evening slots tend to break. Decide now what the weekend version of the ritual is - after lunch, or just before an afternoon outing - and say it out loud so everyone knows. Keeping two slightly different times, one for weekdays and one for weekends, is more durable than insisting on a single slot that does not fit Saturday.",
  },
  8: {
    familyActivity: "Fill a clear glass with water, dim the room, and hold a torch behind it so the light passes through. Add a drop of milk or a piece of coloured cellophane if you have it and watch the beam change. Ask your child what colour the aurora on the screen was, and whether the glass looks anything like it. There is no need to explain charged particles or the physics of the upper atmosphere; noticing and describing the colour is plenty for a five-minute activity on a school night.",
    countdownTip: "An effects door is the easiest one to share with someone who is not in the room. If a grandparent or a far-away relative has been meaning to join in, today is a good day to send a short video call invitation and open the aurora together on a shared screen. One screen and one reaction beats two households opening the same door separately, and it gives the relative a concrete reason to call again before Christmas Eve.",
  },
  9: {
    familyActivity: "Fold two paper aeroplanes and give each one a reindeer name. Fly them three times down a hallway or across a table, measure the distance with footsteps rather than a ruler, and write the best result on a scrap of paper. Ask which launch angle worked and why, then compare it with the Turbo Sleigh flyby in today's story. The whole game takes five minutes, needs only paper, and quietly turns a story card into a small experiment the child runs themselves.",
    countdownTip: "You are now into the second week, the point where a countdown most often becomes a row of unopened doors. Before opening today's, look back through the first eight cards and ask your child to pick a favourite and say one sentence about it. A one-minute recap reconnects the story so far without any pressure to catch up on missed days, and it usually revives interest more effectively than a reminder from an adult.",
  },
  10: {
    familyActivity: "Tip five clean socks onto the floor and let your child pair them blindfolded, or with their eyes closed if a blindfold is too much fuss. The odd one out becomes a 'mystery crew member' with a name, a job on the sleigh, and one sentence of backstory. Write the name on a sticky note and put it on the sock. It is a five-minute game that uses laundry rather than craft supplies, and the invented character can reappear on later story doors.",
    countdownTip: "Day 10 is a natural point to be honest about missed doors. If the family has skipped a few, say plainly that the countdown continues from today and that nothing needs to be opened twice. Children notice a row of empty windows on a paper calendar; a browser calendar has no such row, which is exactly why it is forgiving. Removing the idea of 'catching up' is often what keeps the remaining fourteen days going.",
  },
  11: {
    familyActivity: "Today's story is a fireside cookie bake-off, so make a no-oven version in five minutes. Give your child a plain biscuit, a spoonful of cream or yoghurt, and a pinch of cinnamon, and ask them to arrange three biscuits into a small 'campfire' shape on a plate. Nominate two judges - a parent and a soft toy - and have your child present one biscuit to each, then invent the single comment each judge gives. Read the story card aloud while they eat it. No baking, no hot tray, and the child does the arranging.",
    countdownTip: "December 11 is past the halfway-to-halfway point, and a visible record helps more than a verbal reminder here. Write the remaining thirteen numbers on a strip of paper, stick it somewhere the family passes every day, and let your child cross one off after each door. Seeing the shrinking list is a quieter form of anticipation than an adult announcing how many days are left, and it gives the child something to be in charge of.",
  },
  12: {
    familyActivity: "This door marks the halfway celebration, so make twelve marks to match it. On dark paper, dab twelve 'fireworks' with a fingertip or a cotton bud, and for each dab say one thing that has gone well this month. Then look at the fireworks on the screen and count how many different colours your child can name. If a relative wants to join by video, open the effect while they are on the call so everyone sees the same burst at the same time.",
    countdownTip: "Halfway is a good moment to take one photograph of the family with the calendar on the screen, to set beside another one on Christmas Eve. It is also the easiest point to invite someone who has not taken part yet: a grandparent, an aunt, or a friend in a group chat can join for the remaining twelve doors without needing to know what happened in the first twelve. Send the link today rather than waiting until the last few days.",
  },
  13: {
    familyActivity: "Make a snowglobe that cannot leak. Put a little water, a pinch of glitter or torn white paper, and a small plastic tree or button into a clear jar with a tight lid. Let your child screw the lid on, shake it, and then compare their town with the Crystal Snowglobe Town collectible card on the screen. Ask them to find three differences. Keep the jar on a shelf for the rest of December and shake it once on each remaining door as a small physical echo of the countdown.",
    countdownTip: "The thirteenth art card is a sensible point to hand the archive over to the child. Give them a folder, a shoebox, or a shared photo album and make them responsible for filing each new card. Owning the collection is a surprisingly strong reason to keep opening doors through the quieter middle of the month, and it leaves the family with something to look through together on Christmas Eve.",
  },
  14: {
    familyActivity: "Choose one reusable cup or tumbler from the cupboard and make it the 'polar snowglobe tumbler' for the evening. Cut a paper label, let your child name the cup, and tape the label on. For the rest of the day that is the only cup they drink from, and at bedtime they report whether the 'polar crew' completed its supply mission. It is a two-minute bit of make-believe that turns a digital unlock into something they carry around the house.",
    countdownTip: "Unlock doors can easily become a quick tap and a scroll past. Today, deliberately add one small offline action after the unlock and let it take longer than the tap did. If your family started a 24-square grid on Day 3, this is a good day to check it is still being filled in; if it lapsed, restart it from today without backfilling the empty squares.",
  },
  15: {
    familyActivity: "Blow a small paper ball along a table through a straw, three times, and mark where it stops with a piece of tape. Ask your child which attempt went furthest and what they changed between tries - how hard they blew, the angle of the straw, or where they held it. Write the winning distance in footsteps on a scrap of paper. There is no formula to teach; the point is that a 'supersonic sleigh test' becomes a test they actually ran.",
    countdownTip: "Mid-December is usually crowded with concerts, deadlines, and tired evenings, so the fixed slot often collapses here. Move the door earlier in the day for this week - immediately after coming home, or before the evening gets busy - rather than waiting for a calm moment that may not arrive. A two-minute opening at a slightly odd time keeps the chain intact far better than skipping three days and reopening with a long catch-up session.",
  },
  16: {
    familyActivity: "A recipe card is the easiest door to extend into the kitchen. Slice an apple thinly, dust it with cinnamon, and let an adult warm it briefly, then ask your child to close their eyes and guess the three ingredients from the smell alone. Read the Spiced Apple Pie recipe card aloud together and talk about which step they would like to try for real at the weekend. The five-minute version needs no pastry, no oven, and no shopping.",
    countdownTip: "If your family is going to cook one thing from this calendar, make it this one at the weekend. A screen card that turns into a real activity is the kind of day children describe weeks later, and it does not require adding another page to the site. Put the recipe on the fridge and let your child be the one to remind the adults when it is time to make it.",
  },
  17: {
    familyActivity: "With the main light off, hold a torch behind a sheet of white paper and move it closer, then further away, watching the shadow grow and shrink. Ask which distance looks most like a whiteout. Then return to the blizzard on the screen and ask which version seems more like real snow, and why. The comparison takes five minutes, needs only a torch and paper, and gives a very visual door a calm, deliberate ending.",
    countdownTip: "Two effects doors sit close together in this part of the month, and children often want to open tomorrow's immediately. That is a good moment to restate the one-door-a-day rule and give them a job: let them be the person who calls everyone to the screen tomorrow. Anticipation is easier to hold when the child owns the next opening rather than being told to wait for it.",
  },
  18: {
    familyActivity: "A bonus day is a natural excuse to look backwards. Bring up the Gingerbear Candle story from Day 3 and ask your child to tell a three-sentence sequel: what is the bear baking now, who arrives at the bakery, and what goes wrong. Write the sentences down exactly as they say them and put the note in the folder with the collectible cards. No correcting of spelling or plot - the point is that today's reward becomes a story they authored.",
    countdownTip: "When a door is labelled a bonus, use it as a checkpoint instead of an extra. Ask your child to name three doors they remember from the first half of the month, in any order, and accept whatever they come up with. A one-minute recall session costs nothing, needs no preparation, and usually surfaces which days actually landed - useful information for how you spend the last six.",
  },
  19: {
    familyActivity: "Pick a song everyone already knows and keep the beat with a spoon on a mug. Then invent one new verse about Candy Lane, using whatever your child suggests for the first line, and sing the whole thing once. Stop there. Five minutes is enough, and ending while it is still fun matters more than a polished performance. If someone in the family plays an instrument, let them add two notes rather than taking over the rhythm.",
    countdownTip: "With five doors left, start preparing the ending. Ask who gets to press the button on Christmas Eve, and whether the family will take a photograph or read the notes in the gift room aloud. A small plan made now gives the last door a shape, and it stops December 24 from arriving as just another icon on a grid.",
  },
  20: {
    familyActivity: "Cut a strip of card into a ticket and let your child write a destination on it - a real place, an imaginary one, or simply 'the North Pole'. Add the names of everyone they would take along and tear the end off as a ticket stub. Keep both halves in the folder with the other collectible cards. The Aurora Express ticket then becomes a prop they can hand to people at home, which extends the door well beyond the two minutes on screen.",
    countdownTip: "The set of art cards is nearly complete, so ask your child to rank their top three and explain each choice. Comparing cards takes longer than opening a new one and produces a much better conversation. It is also a gentle way to slow the pace as the countdown approaches its end, when the temptation is to rush through the remaining doors.",
  },
  21: {
    familyActivity: "The longest night is a good reason to turn the lights down deliberately. Put one small lamp or a torch on the table, and take turns saying one thing the family did during the darkest part of this year. Then ask your child to notice whether tomorrow's daylight feels any different, and mark a guess on the calendar. There is no astronomy lesson required - a quiet minute and one observation are enough for a five-minute solstice activity.",
    countdownTip: "Around December 21 the sun sets early enough that an after-dinner door can feel like the middle of the night. Consider moving the opening to just before bedtime, or slightly earlier if your child is tired by then. Talking briefly about the days beginning to lengthen again gives this door a natural hook that has nothing to do with presents.",
  },
  22: {
    familyActivity: "Bring back the cocoa tin from Day 6 and draw one of the name slips inside it. Whoever is drawn becomes tonight's 'hot cocoa officer' and decides whether the family adds marshmallows, cinnamon, or nothing at all. If the tin has been lost, three folded scraps of paper work just as well. The activity takes two minutes, reuses something the child made, and quietly ties the end of the countdown back to its beginning.",
    countdownTip: "Only two doors remain, so make the remaining count visible rather than saying it. Show your child the 24-square grid or the strip of numbers from Day 11 and let them count what is left themselves. Handing over the counting turns anticipation into something they control, and it makes the last two openings feel deliberate instead of abrupt.",
  },
  23: {
    familyActivity: "Line up a few small lights, torches, or even pieces of paper as a sleigh runway across the floor. Let your child count down from three and switch off the last light on 'one', then say one sentence they want to carry into tomorrow. Open the Christmas Eve Eve glow on the screen first so the room has a colour to copy. The whole activity takes five minutes and needs nothing that has to be bought or charged.",
    countdownTip: "This is the day to send the link and the time to anyone joining by video on Christmas Eve, rather than trying to organise it on the night itself. Remind your child that tomorrow is the final door, so the ending is expected rather than sudden. If your family has been collecting cards or notes, put them all in one place tonight ready for the last evening.",
  },
  24: {
    familyActivity: "Let the child press the final button themselves, with everyone else in the room. After the fireworks, go round once and have each person name their favourite day from the twenty-four and why. Close the folder, the album, or the 24-square grid together, and take one photograph. Then write a single sentence to next December - what the family would like to do again - and seal it in an envelope to open in eleven months' time. The ritual ends with the family, not the screen.",
    countdownTip: "The countdown stops here, but nothing has to disappear on Christmas morning. The Day 0 guide has ideas for Christmas Day itself, and the notes in a gift room can be reread over the following week. If you would rather the room be removed, the Contact page explains how to request deletion using the JOLLY-XXXXX code. Thank you for keeping a small daily pause going for twenty-four days.",
  },
};

export function getDoorActivity(id: number): DoorActivity {
  return DOOR_ACTIVITIES[id] ?? DOOR_ACTIVITIES[1];
}
