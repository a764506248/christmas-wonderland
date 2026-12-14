/**
 * Static trust / information pages.
 *
 * Single source of truth for both the Vue InfoPage and the Worker SSR response,
 * so crawlers and visitors always see identical wording. Existing /parents and
 * /privacy copy is preserved verbatim at the top of each page; everything added
 * for the AdSense trust-page review is appended after those original sections.
 */

export type TrustSlug = 'parents' | 'privacy' | 'about' | 'contact' | 'terms';

export interface TrustSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TrustFaq {
  question: string;
  answer: string;
}

export interface TrustLink {
  label: string;
  to: string;
  variant?: 'mint' | 'gold' | 'primary';
}

export interface TrustPage {
  slug: TrustSlug;
  pill: string;
  h1: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  /** Preserve the pre-existing og:description wording on legacy pages. */
  ogDescription?: string;
  sections: TrustSection[];
  faqs?: TrustFaq[];
  links: TrustLink[];
}

export const TRUST_PAGES: Record<TrustSlug, TrustPage> = {
  parents: {
    slug: 'parents',
    pill: 'FOR PARENTS & FAMILIES',
    h1: 'Parents Guide & Child Safety — ChristmasGiftBox',
    lead: 'ChristmasGiftBox (christmasgiftbox.org) is built so parents, grandparents, and relatives can share holiday cheer with kids safely and for free.',
    metaTitle: 'Parents Guide & Child Safety | ChristmasGiftBox',
    metaDescription:
      'Learn how ChristmasGiftBox keeps online Christmas gift boxes safe for kids: no login, private noindex gift links, and non-personalized ads.',
    ogDescription:
      'Family-safe holiday fun: no sign-up, private kid gift links, and non-personalized advertising.',
    sections: [
      {
        heading: '1. No Accounts, No Login, No App Download',
        paragraphs: [
          'Neither parents nor children need to create an account, enter an email address, or install an app. Gift boxes open right inside any phone, tablet, or desktop browser.',
          'This is a deliberate design choice, not a missing feature. A countdown that a family uses for a few weeks in December should not require a password, an email confirmation, or a profile that outlives the holiday. Removing the sign-up step also removes the most common reason a children’s site ends up holding personal data it does not need.',
        ],
      },
      {
        heading: '2. Private Gift Links Are Hidden from Search Engines',
        paragraphs: [
          'Every personalized gift room (/gift/JOLLY-XXXXX) is served with noindex, nofollow so search engines never index a child\'s gift page or family cheer notes.',
          'A gift link is private in the practical sense: it is unguessable, it is not listed anywhere on the site, and it is excluded from search indexes. It is not password protected, though, so treat the link itself as the secret. Share it in a family message rather than posting it to a public group, classroom board, or social story.',
        ],
      },
      {
        heading: '3. Family-Safe & Non-Personalized Advertising',
        paragraphs: [
          'To keep the site 100% free, pages may display Google AdSense slots configured for non-personalized, family-safe ads without interest-based behavioral tracking.',
          'Non-personalized means the ad is chosen from contextual signals — roughly, what the page is about — rather than from a profile of past browsing. It does not mean "no cookies at all": ad providers may still set cookies for frequency capping, fraud prevention, and aggregated reporting. The site has no login, no shopping cart, and no user profiles of its own, so there is no first-party behavioral data to combine with those ads.',
        ],
      },
      {
        heading: '4. How to Review a Child’s Gift Room Before Sharing',
        paragraphs: [
          'Open the generated link yourself on the device you plan to hand over. Check the child’s name, the sender label, the postcard text, and the three packed toys. Then tap through each toy once — the Crystal Snowglobe, the North Pole Music Box, the Sky Fireworks Cannon, and the Talking Polar Bear — to confirm the sound and animation settings suit your child.',
          'If a child is sensitive to movement or sound, use the Pause FX toggle in the top bar before handing the device over. Cheer notes left by relatives appear inside the gift room, so it is worth reading the existing notes once as well. If you want a link removed, or a note taken down, email the address on the Contact page with the gift code and we will handle it.',
        ],
        bullets: [
          'Preview the whole flow once on a real phone, not just on a desktop',
          'Use a nickname or first name only — never a full legal name, address, or phone number',
          'Keep the link inside family messages; do not post it publicly',
          'Use Pause FX for children who prefer calmer animation',
        ],
      },
      {
        heading: '5. What We Store — and What We Never Ask For',
        paragraphs: [
          'Creating a gift box stores a first name or nickname, a sender label, the selected toys, and the holiday message, so the shareable link can be reopened later. There is no email field, no date of birth, no location prompt, and no chat between children. Families who only want the 24 public Advent doors can use the calendar without creating anything at all.',
        ],
      },
      {
        heading: '6. Screen-Time Suggestions',
        paragraphs: [
          'The calendar is designed around one door a day, not an open-ended session. A useful rhythm is two to five minutes after dinner: open the door, read the short North Pole card together, and close the tab. The illustrated keepsakes and story prompts are there to start a conversation offline, not to extend the session.',
          'For younger children, sit with them and treat the door as a shared read-aloud. For older children, let them open it independently and ask them to retell the day’s story at breakfast. If the animations become a distraction rather than a treat, Pause FX and the browser’s own back button are enough to stop.',
        ],
        bullets: [
          'One door per day, ideally at a predictable time',
          'Keep the first session under five minutes',
          'Read the story card aloud together',
          'Close the tab after the door is opened',
        ],
      },
      {
        heading: '7. Children’s Privacy (COPPA and GDPR-K)',
        paragraphs: [
          'ChristmasGiftBox is a general-audience family site that children can use without an account. We do not knowingly collect personal information directly from children, do not run behavioural advertising, and do not offer public posting, chat, or messaging between users. Personalized gift rooms are excluded from search indexing by default.',
          'If you are a parent or guardian and believe a gift room contains information about your child that should be removed, send the gift code to the address on the Contact page. Removal requests do not require you to create an account or prove an identity we never collected in the first place.',
        ],
      },
      {
        heading: '8. Third-Party Services a Parent Should Know About',
        paragraphs: [
          'The site runs on Cloudflare Pages and Workers, uses Google AdSense for advertising, loads Google Fonts for typography, and uses Microsoft Clarity for aggregate, non-identifying usability analytics such as scroll and click patterns. None of these is given a child’s name, a gift message, or a family cheer note by us. The Privacy Policy lists what each service can see on its own.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to create an account or give an email address?',
        answer: 'No. There is no registration, no login, and no email field anywhere in the public flow. Gift boxes and the 24 Advent doors both work directly in the browser.',
      },
      {
        question: 'Can other people find my child’s gift page on Google?',
        answer: 'No. Every /gift/ page is served with noindex, nofollow and is not listed in the sitemap or on any public index page. The link is only known to people you share it with.',
      },
      {
        question: 'What does "non-personalized ads" actually mean?',
        answer: 'Ads are selected from contextual signals about the page rather than from a history of your browsing. Providers may still use cookies for frequency capping, fraud prevention, and aggregate reporting.',
      },
      {
        question: 'Is there chat, or any way for strangers to contact my child?',
        answer: 'No. There is no chat, no public comment area, no friend list, and no messaging between users. Cheer notes can only be added by someone who already has the private gift link.',
      },
      {
        question: 'Can I turn off the snow, fireworks, and music?',
        answer: 'Yes. The Pause FX toggle in the top bar stops the particle effects, and the music box only plays when a song is tapped. Nothing autoplays with sound on page load.',
      },
      {
        question: 'What information should I avoid putting in a gift message?',
        answer: 'Use a first name or nickname only. Do not include full legal names, street addresses, phone numbers, school names, or photos. The message is stored so the link keeps working.',
      },
      {
        question: 'How long should my child use the site each day?',
        answer: 'One door a day is the intended pace — usually two to five minutes. The story cards are written to be read aloud together and then continued offline.',
      },
      {
        question: 'How do I delete a gift box or a family note?',
        answer: 'Email the address on the Contact page with the JOLLY-XXXXX gift code and say what should be removed. You do not need an account or any identity documents.',
      },
      {
        question: 'Does the site work on a tablet without installing anything?',
        answer: 'Yes. It runs in Safari, Chrome, and other modern browsers on iPhone, iPad, Android, and desktop. There is no app download and no push notification permission request.',
      },
      {
        question: 'Is ChristmasGiftBox affiliated with a toy brand or a retailer?',
        answer: 'No. It is an independent, self-funded web project with no sponsorship, no affiliate links, and no paid product placement. Ads are the only revenue source.',
      },
    ],
    links: [
      { label: 'Read Privacy Policy', to: '/privacy', variant: 'mint' },
      { label: 'About This Site', to: '/about', variant: 'gold' },
      { label: 'Christmas Countdown', to: '/christmas-countdown', variant: 'gold' },
      { label: 'Back to Home', to: '/', variant: 'primary' },
    ],
  },

  privacy: {
    slug: 'privacy',
    pill: 'PRIVACY & TERMS',
    h1: 'Privacy Policy — ChristmasGiftBox',
    lead: 'Last updated: December 10, 2026 · Domain: christmasgiftbox.org',
    metaTitle: 'Privacy Policy | ChristmasGiftBox',
    metaDescription:
      'Read the ChristmasGiftBox privacy policy for christmasgiftbox.org: minimal gift data storage, private kid links, and non-personalized AdSense ads.',
    ogDescription:
      'Privacy policy and non-personalized ad disclosure for christmasgiftbox.org.',
    sections: [
      {
        heading: '1. Information We Store',
        paragraphs: [
          'When you create a holiday gift box or leave a family note, we store only the first name/nickname, sender label, selected toys, and holiday message you submit in Cloudflare D1 so your shareable link works. We do not require registration, passwords, or email addresses.',
        ],
      },
      {
        heading: "2. Children's Privacy & Search Indexing",
        paragraphs: [
          'Personalized gift pages (/gift/*) send noindex, nofollow headers so they are not listed in search results. Parents should avoid entering full legal names, street addresses, or phone numbers in public notes.',
        ],
      },
      {
        heading: '3. Advertising (Google AdSense)',
        paragraphs: [
          'We use Google AdSense (ca-pub-7364989598245798) to keep ChristmasGiftBox free. Google may use standard cookies for frequency capping and aggregated reporting under non-personalized ad settings.',
        ],
      },
      {
        heading: '4. Contact',
        paragraphs: [
          'Questions or removal requests for any gift code? Email us at 764506248@qq.com.',
        ],
      },
      {
        heading: '5. Non-Personalized Ads in Detail',
        paragraphs: [
          'ChristmasGiftBox is intended for a family audience including children, so advertising is configured for non-personalized delivery. Non-personalized ads use contextual signals — the content of the page being viewed — instead of a profile built from a visitor’s past activity across other sites. Interest-based targeting, remarketing, and behavioural profiling are not part of how this site is configured.',
          'Non-personalized does not mean cookie-free. Google and its partners may still place or read cookies and similar identifiers for frequency capping, fraud and abuse prevention, conversion measurement at an aggregate level, and technical delivery. This is the narrow set of purposes described in Google’s own documentation for non-personalized ad serving. We do not add our own tracking pixels on top of the ad unit, and we do not build user profiles.',
          'Because the site has no accounts, no checkout, and no logged-in state, there is no first-party identifier for us to share with an advertiser. Gift-box content — names, postcards, cheer notes — is stored in our own database and is never passed to an ad provider.',
        ],
      },
      {
        heading: '6. Cookies and Third-Party Services',
        paragraphs: [
          'Beyond Google AdSense, the site loads Google Fonts for typography and Microsoft Clarity for aggregate usability analytics such as scroll depth and click patterns. Cloudflare hosts the pages and serves them through its edge network; like any host, it processes technical request data such as IP address, user agent, and request time in order to deliver the page and defend against abuse.',
          'These services operate under their own privacy policies. They may set cookies or use local storage on their own terms. We do not feed them gift-box content, family cheer notes, or any child’s name. There is no advertising identifier of our own, no cross-site tracking script that we control, and no session-replay capture of text typed into a gift message.',
        ],
        bullets: [
          'Google AdSense — contextual, non-personalized advertising',
          'Google Fonts — font delivery, no gift-box data',
          'Microsoft Clarity — aggregate interaction analytics',
          'Cloudflare — hosting, delivery, and abuse prevention',
        ],
      },
      {
        heading: '7. Children’s Data: COPPA and GDPR-K',
        paragraphs: [
          'ChristmasGiftBox is a general-audience family site. We do not knowingly collect personal information directly from children, do not require an age or date of birth, and do not offer public profiles, chat, or open messaging. The 24 Advent doors can be used without submitting anything at all.',
          'A gift box stores only what a parent or relative types into the form. Under COPPA and the GDPR’s child-protection provisions (GDPR-K), a parent or guardian may request access to or deletion of anything in a gift room by emailing the address below with the JOLLY-XXXXX code. Because we never collect an email address or an identity document during creation, we cannot — and will not — ask for one as a condition of honouring a deletion request. We respond within 3–5 business days.',
        ],
      },
      {
        heading: '8. Data Retention and Deletion',
        paragraphs: [
          'Gift boxes and cheer notes are kept so that a shared link continues to open for the family that created it. They are not sold, licensed, or used to build marketing lists. When a removal request arrives, we delete the referenced gift box and its notes from the database. Routine server and edge logs are short-lived technical records handled by the hosting provider under its own retention policy.',
        ],
      },
      {
        heading: '9. Consent Management and Regional Settings',
        paragraphs: [
          'Where consent is required for non-essential cookies — in particular for visitors in the EU and UK — a Google-certified Consent Management Platform must be in place and configured before any personalized processing occurs. The site’s advertising is non-personalized by design; if a consent layer is deployed, this policy will be updated to describe the choices it offers and how to change them later.',
          'Visitors who prefer to avoid third-party cookies entirely can use their browser’s tracking-protection settings, a content blocker, or a private browsing window. The 24 Advent doors, the gift builder, and the browser toys do not depend on advertising cookies to function.',
        ],
      },
      {
        heading: '10. Changes to This Policy',
        paragraphs: [
          'If the services behind the site change, this page will be updated and the date at the top revised. Material changes to how children’s data is handled will be described plainly rather than buried in legal wording. Questions, corrections, and removal requests can be sent to 764506248@qq.com.',
        ],
      },
    ],
    links: [
      { label: 'Parents Guide', to: '/parents', variant: 'mint' },
      { label: 'Terms of Use', to: '/terms', variant: 'gold' },
      { label: 'About This Site', to: '/about', variant: 'gold' },
      { label: 'Back to Home', to: '/', variant: 'primary' },
    ],
  },

  about: {
    slug: 'about',
    pill: 'ABOUT CHRISTMASGIFTBOX',
    h1: 'About ChristmasGiftBox',
    lead: 'A free, independent browser-based Christmas countdown and gift box, built for families who want a small daily ritual without an account, an app, or a shopping list.',
    metaTitle: 'About ChristmasGiftBox | Free Online Christmas Gift Box',
    metaDescription:
      'Who runs ChristmasGiftBox, why it is free, and why it stays no-account, no-email, and non-personalized-ad only. An independent family holiday project.',
    sections: [
      {
        heading: 'Who operates this site',
        paragraphs: [
          'ChristmasGiftBox (christmasgiftbox.org) is an independent, self-funded web project maintained by the owner of this domain. It is not operated by a toy brand, a retailer, a publisher network, or an ad agency, and it is not a storefront. There is no company profile page to read because there is no company behind it — just a small seasonal site that is built, hosted, and kept online by its maintainer.',
          'The only published point of contact is the email address on the Contact page, which is also listed in the Privacy Policy. That address handles content corrections, gift-room removal requests, privacy questions, and technical problems. We do not publish a phone number, a mailing address, or a live chat because we cannot reliably staff them, and pretending otherwise would be worse than saying so.',
        ],
      },
      {
        heading: 'Why the site exists',
        paragraphs: [
          'A paper Advent calendar is a lovely object, but it has three practical limits: someone has to buy it, someone has to be in the same room to open it, and the surprise is the same every year. ChristmasGiftBox started as an attempt to keep the daily rhythm while removing those limits. One illustrated door opens each day from December 1 to 24, and a relative anywhere in the world can pack a small digital gift box and send a private link in about thirty seconds.',
          'The audience we had in mind is ordinary families: grandparents in another city, parents looking for a two-minute bedtime routine, teachers with one screen at the front of a classroom, and friends who share a group chat rather than a postcode. Nothing on the site asks who those people are.',
        ],
      },
      {
        heading: 'Why it stays free, with no account and no email',
        paragraphs: [
          'A countdown used for a few weeks in December does not justify a permanent user account. Requiring an email address would create a database of families and children that the site does not need, would add a confirmation step between a grandparent and a gift, and would leave personal data sitting in a system long after the holiday is over. Removing registration was the simplest way to avoid all three.',
          'Keeping it free also keeps it usable for the people the site is for. There is no free trial, no premium tier, no paid extra doors, and no checkout. The cost of hosting is covered by contextual advertising; there are no affiliate links, no sponsored content, no paid placements, and no product recommendations.',
        ],
      },
      {
        heading: 'Why advertising is non-personalized',
        paragraphs: [
          'Because children are part of the intended audience, the site is configured for non-personalized, family-safe advertising rather than interest-based targeting or remarketing. Ads are chosen from the context of the page, not from a history of where a visitor has been. Providers may still use cookies for frequency capping, fraud prevention, and aggregate reporting — the Privacy Policy explains exactly what that means.',
          'We consider this a design constraint, not a marketing claim. A site that tells parents it is child-safe should not simultaneously be building behavioural profiles of the people using it.',
        ],
      },
      {
        heading: 'How the site is built',
        paragraphs: [
          'The front end is a Vue application served through Cloudflare Workers, which also renders route-specific titles, descriptions, canonical URLs, and semantic HTML for crawlers. Gift boxes and family cheer notes are stored in a small Cloudflare D1 database; the fields are limited to a first name or nickname, a sender label, the chosen toys, and a short message. An ads.txt file is published, and a sitemap lists the public pages.',
          'Personalized gift rooms are served with noindex, nofollow and are deliberately excluded from the sitemap. That is the single most important privacy decision in the architecture: a child’s name and a family’s notes should never become a search result.',
        ],
      },
      {
        heading: 'Editorial approach',
        paragraphs: [
          'The guides on this site are written to answer a specific question — how to run a 24-door countdown, how to share one link with friends, how to pick a non-chocolate calendar — rather than to repeat a keyword. Where a page covers a topic we cannot verify first-hand, we say so instead of inventing a founder story, a launch date, a partnership, or a statistic.',
          'We do not publish user-submitted guest posts, and we do not sell links. If a page is wrong or out of date, the Contact page is the right place to tell us; corrections are made without requiring an account.',
        ],
      },
      {
        heading: 'Scope and limits',
        paragraphs: [
          'This is a seasonal hobby project, not a service with an uptime guarantee. Features may change between seasons, older gift links may eventually expire, and some pages are written for a specific December. The Terms of Use page sets out the practical boundaries. What does not change is the baseline: no account, no email collection, no paid doors, no behavioural ads, and no indexing of private gift rooms.',
        ],
      },
    ],
    links: [
      { label: 'Contact Us', to: '/contact', variant: 'mint' },
      { label: 'Parents Guide', to: '/parents', variant: 'gold' },
      { label: 'Privacy Policy', to: '/privacy', variant: 'gold' },
      { label: 'Back to Home', to: '/', variant: 'primary' },
    ],
  },

  contact: {
    slug: 'contact',
    pill: 'CONTACT',
    h1: 'Contact ChristmasGiftBox',
    lead: 'One published email address handles privacy requests, gift-room removals, corrections, and technical problems.',
    metaTitle: 'Contact ChristmasGiftBox | Email & Response Times',
    metaDescription:
      'Contact the ChristmasGiftBox maintainer by email for gift-code removal, privacy requests, corrections, and bug reports. Typical reply within 3–5 business days.',
    sections: [
      {
        heading: 'Email',
        paragraphs: [
          'Write to 764506248@qq.com. This is the same address published in the Privacy Policy, and it is monitored by the person who maintains the site. Please include the JOLLY-XXXXX gift code whenever your message concerns a specific gift room — without it we cannot locate the record.',
        ],
      },
      {
        heading: 'What we can help with',
        paragraphs: [
          'Removal of a gift box or an individual cheer note, questions about what is stored, correction of a factual error on a guide, reports of a broken door or a toy that will not load, and AdSense or advertising-related questions about this domain. Parents and guardians requesting deletion of a child’s information do not need an account, an identity document, or any information we did not collect in the first place.',
        ],
      },
      {
        heading: 'Response time',
        paragraphs: [
          'We aim to reply within 3–5 business days. December is the busiest period for the site, so a reply may take the full window. Removal requests are actioned before a general reply is drafted, and we will confirm once the record has been deleted.',
        ],
      },
      {
        heading: 'What we do not offer',
        paragraphs: [
          'There is no phone line, no postal address, no live chat, and no ticketing portal. We also cannot recover a gift code you have lost, reset a password (there are no passwords), or restore a link after a completed deletion request. Saying this plainly is more useful than leaving a contact form that nobody answers.',
        ],
      },
      {
        heading: 'Before you write',
        paragraphs: [
          'For questions about how child safety works, the Parents Guide is usually faster. For what is stored and which third-party services are involved, see the Privacy Policy. For the boundaries on using and sharing gift links, see Terms of Use. All three are linked in the footer of every page.',
        ],
      },
    ],
    links: [
      { label: 'Parents Guide', to: '/parents', variant: 'mint' },
      { label: 'Privacy Policy', to: '/privacy', variant: 'gold' },
      { label: 'About This Site', to: '/about', variant: 'gold' },
      { label: 'Back to Home', to: '/', variant: 'primary' },
    ],
  },

  terms: {
    slug: 'terms',
    pill: 'TERMS OF USE',
    h1: 'Terms of Use — ChristmasGiftBox',
    lead: 'Plain-language terms for a free, no-account holiday web app. Using the site means accepting these boundaries.',
    metaTitle: 'Terms of Use | ChristmasGiftBox',
    metaDescription:
      'Terms of use for ChristmasGiftBox: free personal use, gift-link sharing boundaries, content licensing, disclaimers, and how these terms may change.',
    sections: [
      {
        heading: '1. Agreement',
        paragraphs: [
          'By using christmasgiftbox.org you agree to these terms. If you do not agree, please stop using the site. There is no account to close and nothing to cancel — simply close the tab. These terms apply to the public Advent calendar, the gift box builder, personalized gift rooms, and the guides published on this domain.',
        ],
      },
      {
        heading: '2. The service is free and personal',
        paragraphs: [
          'ChristmasGiftBox is provided free of charge for personal, non-commercial, family and educational use. There is no registration, no subscription, no paid tier, and no purchase required to open any of the 24 doors. You may use it at home, in a classroom, or in a family group chat. You may not resell access, charge others to open a gift box you created, use the site as part of a paid lead-generation flow, or embed it inside a product or app you charge for.',
        ],
      },
      {
        heading: '3. Gift links and their boundaries',
        paragraphs: [
          'A gift room is identified by a JOLLY-XXXXX link. That link is not password protected: anyone who has it can open the room and read the postcard and cheer notes inside. It is excluded from search engines with noindex, nofollow and is not listed in the sitemap, but exclusion from indexing is not the same as encryption or access control.',
          'Share the link only with people you intend to see its contents. Do not post it to a public forum, a public social story, a classroom display board visible to strangers, or any place where it can be scraped. Use a first name or nickname only, and never enter someone else’s personal information, a full legal name, a street address, a phone number, or a photograph without their consent.',
          'You are responsible for the text you type into a gift message and for the notes you leave in a gift room. Do not use the message field for advertising, spam, threats, harassment, or unlawful content. We may remove a gift room or a note that violates this section, and will remove one promptly on a parent or guardian’s request.',
        ],
      },
      {
        heading: '4. Content and intellectual property',
        paragraphs: [
          'The illustrations, story cards, toy interactions, page text, and site design are provided for you to view and enjoy through the site itself. You may link to a public page, quote a short passage with attribution, and share a gift link you created. You may not mirror the site, scrape it in bulk, republish its guides as your own, train a commercial dataset on its contents, or remove attribution and advertising while re-hosting it elsewhere.',
          'Short printable keepsakes from the calendar are intended for personal family use. If you are a teacher, using a door as a classroom activity is fine; publishing the whole 24-door set as a downloadable commercial resource is not.',
        ],
      },
      {
        heading: '5. Advertising',
        paragraphs: [
          'The site is supported by contextual, non-personalized advertising. Ads are third-party content: we do not endorse the advertisers, control the creative, or guarantee that a particular ad will or will not appear. Ad labels are kept neutral and are not styled to imitate site navigation or a game control. The Privacy Policy explains which providers are involved and what they may store.',
        ],
      },
      {
        heading: '6. Availability and "as is" disclaimer',
        paragraphs: [
          'This is a seasonal independent project provided "as is", without an uptime guarantee or a warranty of any kind. Pages may be unavailable during deployment, features may change between seasons, effects may behave differently across browsers, and older gift links may eventually expire. We do our best to keep the 24 doors working through December, but we cannot promise uninterrupted access, and we are not liable for a missed daily ritual, a lost link, or a device-specific rendering problem.',
          'The site contains no medical, financial, or legal advice. Guides about family routines and classroom activities are general suggestions, not instructions that account for your particular child or school policy.',
        ],
      },
      {
        heading: '7. Third-party sites and services',
        paragraphs: [
          'A page may link to third-party services — the ad provider, a font host, an analytics provider, or an external site — and those services operate under their own terms. We are not responsible for their content or their availability. Leaving christmasgiftbox.org through a link means these terms no longer govern what you see.',
        ],
      },
      {
        heading: '8. Children and supervision',
        paragraphs: [
          'The site is a general-audience family site, not a service directed at children under 13 that collects personal information from them. Young children should use it with a parent, guardian, or teacher present, particularly when a gift link is being created or a cheer note is being written. The Parents Guide explains what is stored and how to request removal.',
        ],
      },
      {
        heading: '9. Changes, removal requests, and contact',
        paragraphs: [
          'These terms may be revised as the site changes; the current version is always this page. Significant changes will be reflected here rather than announced only elsewhere. Gift-room removal requests, privacy questions, corrections, and technical reports go to 764506248@qq.com with the relevant JOLLY-XXXXX code. The Contact page lists what we can and cannot help with, and the expected reply window.',
        ],
      },
    ],
    links: [
      { label: 'Privacy Policy', to: '/privacy', variant: 'mint' },
      { label: 'Contact Us', to: '/contact', variant: 'gold' },
      { label: 'Parents Guide', to: '/parents', variant: 'gold' },
      { label: 'Back to Home', to: '/', variant: 'primary' },
    ],
  },
};

export const TRUST_SLUGS = Object.keys(TRUST_PAGES) as TrustSlug[];
