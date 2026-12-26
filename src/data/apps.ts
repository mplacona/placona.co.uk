export type App = {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  description: string;
  /** Heading for the "What it does" section on the app page. */
  boundaryHeading: string;
  boundary: string;
  privacy: string;
  privacyDetails: string[];
  supportEmail: string;
  supportGuidance: string;
  appStoreUrl?: string;
  relatedLinks?: { href: string; label: string; description: string }[];
  /** Site-relative path to a square icon; when set, the app page shows it beside the name. */
  icon?: string;
  /** Site-relative path to a 1200x630 share image; the site's default card is used when unset. */
  shareImage?: string;
  shareImageAlt?: string;
  /** Short bullets for the app page. */
  features?: string[];
  /** Support page FAQ. Answers are trusted static HTML (they may contain links). */
  faq?: { question: string; answer: string }[];
  /** Questions shown on the app page and published as FAQPage structured data. Plain text only. */
  pageFaq?: { question: string; answer: string }[];
  /** Full page and share title, when the default "name — tagline" isn't wanted. */
  pageTitle?: string;
  /** Link to the licence terms (for example Apple's Standard EULA), shown on the support page. */
  termsUrl?: string;
  /** Headed privacy sections. When set they replace the generic privacyDetails layout. Paragraphs are trusted static HTML. */
  privacySections?: { heading: string; paragraphs: string[] }[];
  /** Shown as "Last updated …" at the foot of the privacy page. */
  privacyUpdated?: string;
  /** Price paragraph on the app page, copied from the live App Store listing. */
  pricing?: string;
  /**
   * SoftwareApplication structured data for the app page. Facts must match the live UK App Store
   * listing that appStoreUrl points to (category, in-app purchase names and prices). No ratings
   * until the listing has them.
   */
  schema?: {
    applicationCategory: string;
    offers: { name: string; price: string }[];
  };
};

export const apps: App[] = [
  {
    slug: 'voicecrisp',
    name: 'VoiceCrisp: Offline Dictation',
    tagline: 'Speak. Get clean text.',
    status: 'Offline dictation for iPhone',
    icon: '/images/apps/voicecrisp-icon.png',
    appStoreUrl: 'https://apps.apple.com/gb/app/offline-dictation-voicecrisp/id6796827445',
    description: 'VoiceCrisp is offline dictation for iPhone. Speech recognition and cleanup run on your device, so you get tidy, corrected text without sending a word to the cloud.',
    boundaryHeading: 'Clean dictation, without changing your point.',
    boundary: 'Hold the button and speak. Whisper speech recognition runs on your iPhone, then a second local pass fixes grammar, homophones, dropped words and mis-hearings, so you get finished text in about a second. It corrects what you said; it does not summarise it or change its meaning. iOS does not let any keyboard use the microphone, so you dictate in VoiceCrisp, then insert the text into any app with the VoiceCrisp keyboard or the clipboard.',
    features: [
      'On-device Whisper speech recognition. After the one-time model download, dictation works in airplane mode.',
      'A second local pass repairs grammar, homophones and mis-transcriptions, which helps with accented English and technical words.',
      'Custom vocabulary for names, brands and jargon, plus always-correct replacements for words it keeps getting wrong.',
      'Start a dictation in the app, from the Action Button, Siri or a Shortcut.',
      'Every transcript is appended to a plain Markdown file, one per month, in the Files app.',
      'A keyboard for inserting recent dictations into any app.',
      'No account, no sign-in and no tracking. Audio is deleted once it has been transcribed.'
    ],
    pricing: 'Free to download. VoiceCrisp Monthly is £7.99 ($7.99) a month and VoiceCrisp Lifetime is a one-time £19.99 ($19.99), both as in-app purchases on the App Store. Needs iOS 17 or later; the advanced cleanup pass needs an iPhone with Apple Intelligence on iOS 26, and older devices use a fast rule-based cleanup instead.',
    schema: {
      applicationCategory: 'UtilitiesApplication',
      offers: [
        { name: 'Free download', price: '0' },
        { name: 'VoiceCrisp Monthly', price: '7.99' },
        { name: 'VoiceCrisp Lifetime', price: '19.99' }
      ]
    },
    privacy: 'VoiceCrisp runs speech recognition and text correction on your iPhone. There is no account and no tracking, and audio is deleted after transcription.',
    privacyDetails: [],
    privacyUpdated: '28 November 2026',
    privacySections: [
      {
        heading: 'What VoiceCrisp processes',
        paragraphs: [
          'VoiceCrisp accesses your microphone only when you choose to record. Your speech is transcribed and corrected for recognition mistakes, punctuation and text coherence on your device. It does not summarise your dictation or change its meaning. Audio is deleted after transcription.'
        ]
      },
      {
        heading: 'What is collected',
        paragraphs: [
          'VoiceCrisp has no user accounts and no advertising or analytics SDKs. It does not collect your recordings, transcripts, contacts, usage data or identifiers.'
        ]
      },
      {
        heading: 'Network use',
        paragraphs: [
          'The app downloads a speech-recognition model when you choose one. Once a model is downloaded, transcription and correction work locally. Network information needed for that download is handled by the download connection and is not retained.'
        ]
      },
      {
        heading: 'Keyboard extension',
        paragraphs: [
          'The VoiceCrisp keyboard does not record audio. It only inserts dictations you have already created in VoiceCrisp into a text field you choose.'
        ]
      },
      {
        heading: 'Files and sharing',
        paragraphs: [
          'If you enable Markdown transcript files or choose to share text, those actions are controlled by you and use the destinations you select. VoiceCrisp does not receive a copy.'
        ]
      },
      {
        heading: 'Purchases',
        paragraphs: [
          'Purchases are processed by Apple through the App Store. VoiceCrisp does not receive your payment details.'
        ]
      }
    ],
    faq: [
      {
        question: 'Does VoiceCrisp work offline?',
        answer: 'Yes. VoiceCrisp downloads a speech model the first time you open it, and you choose the size during setup (the default is 148 MB). After that, dictation and cleanup work in airplane mode.'
      },
      {
        question: 'Can I dictate straight into another app?',
        answer: 'iOS does not let any keyboard use the microphone. You dictate in VoiceCrisp, then switch to the VoiceCrisp keyboard in any app and tap a recent dictation to insert it, or paste it from the clipboard.'
      },
      {
        question: 'Where are my transcripts saved?',
        answer: 'Recent dictations are kept on your iPhone. Every transcript is also appended to a plain Markdown file, one per month, in the Files app, so you can open them in apps such as Obsidian, iA Writer, Drafts or Notes.'
      },
      {
        question: 'What does it cost?',
        answer: 'VoiceCrisp is free to download. VoiceCrisp Monthly is £7.99 ($7.99) a month and VoiceCrisp Lifetime is a one-time £19.99 ($19.99), both as in-app purchases. The price is shown on the purchase screen before you buy.'
      },
      {
        question: 'How do I manage or cancel a subscription?',
        answer: 'On your iPhone, open Settings, tap your name, then tap Subscriptions and choose VoiceCrisp. Cancel at least 24 hours before the renewal date, or Apple may renew it. A lifetime purchase is not a subscription, so there is nothing to cancel.'
      },
      {
        question: 'Which devices does it run on?',
        answer: 'VoiceCrisp needs iOS 17 or later. The advanced cleanup pass uses Apple\'s Foundation Models and needs an iPhone with Apple Intelligence on iOS 26. On older devices VoiceCrisp uses a fast rule-based cleanup engine, so dictation and correction still work.'
      }
    ],
    termsUrl: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
    supportEmail: 'marcos@placona.co.uk',
    supportGuidance: 'Include your iPhone model, iOS version and a short description of what happened. Please do not send personal dictation content unless it is essential to reproducing the problem.'
  },
  {
    slug: 'green-room',
    name: 'Green Room: Talk Day Prep',
    tagline: 'Walk on prepared.',
    status: 'For conference speakers',
    appStoreUrl: 'https://apps.apple.com/gb/app/green-room-talk-day-prep/id6802224870',
    schema: {
      applicationCategory: 'BusinessApplication',
      offers: [
        { name: 'Free download', price: '0' },
        { name: 'Green Room Lifetime', price: '9.99' }
      ]
    },
    relatedLinks: [
      {
        href: '/apps/green-room/speaker-prep-checklist/',
        label: 'The speaker-prep checklist',
        description:
          'A checklist for conference organisers, covering the room, AV, running order and contact details speakers need before they go on stage. Free to copy, no app required.'
      }
    ],
    description: 'Green Room turns a conference speaking engagement into a dated flight plan, so the right preparation happens at the right time.',
    boundaryHeading: 'A timeline for the things that derail a talk.',
    boundary: 'Build a flight plan around an event date, surface blockers before they become stage-day surprises, then turn debrief lessons into checks for the next event. The first event is free; a one-time lifetime unlock adds unlimited events, specialist protocols, your personal runbook and export.',
    privacy: 'Green Room is local-first. Events, notes, checklists and runbooks stay on your iPhone.',
    privacyDetails: [
      'Green Room has no account, developer backend, analytics SDK, advertising SDK, crash reporter or cloud sync. Events, checklists, protocols, debriefs and your personal runbook are stored on your device and are never transmitted anywhere.',
      'If you choose to import conference details from a URL you paste into the app, your iPhone requests that public page directly from its publisher over HTTPS. No event data is sent to Marcos Placona and no request is routed through a Green Room server.',
      'Purchases are processed by Apple through the App Store. Green Room does not receive your payment details.',
      'From version 1.0.3, the lifetime unlock is managed through RevenueCat, a purchase-management service. RevenueCat is told purchase history: which product was bought, when, and the App Store receipt needed to verify it. It identifies this installation with an anonymous ID it generates itself, and is never given your name, email address or Apple Account.',
      'No event name, checklist, protocol, debrief, runbook entry or imported text ever reaches RevenueCat. That data is used only to decide whether to unlock the app; it is not used for advertising or tracking, and it is not linked to your identity. RevenueCat is the only third party Green Room uses.'
    ],
    supportEmail: 'marcos@placona.co.uk',
    supportGuidance: 'Include your iPhone model, iOS version, the app version and a short description of what happened. Please do not send event notes or organiser contact details unless they are essential to reproducing the problem.'
  },
  {
    slug: 'farm-mart',
    name: 'Farm Mart: Cosy Farm Tycoon',
    pageTitle: 'Farm Mart: Cosy Farm Tycoon — Harvest, stock and sell',
    tagline: 'Harvest, stock, sell. For real',
    status: 'Farm shop game for iPhone',
    icon: '/images/apps/farm-mart-icon.png',
    shareImage: '/images/apps/farm-mart-share.jpg',
    shareImageAlt: 'Farm Mart for iPhone: a farmer carries tomatoes past a farm shop full of customers. Run your farm shop. No ads. No gems.',
    appStoreUrl: 'https://apps.apple.com/gb/app/farm-mart-as-advertised/id6830370051',
    schema: {
      applicationCategory: 'GameApplication',
      offers: [
        { name: 'Free download', price: '0' }
      ]
    },
    description: 'Run a cosy farm shop on iPhone. Play Sunny Acres free. Try Millbrook Bakery free until your first loaf sells. No ads, gems or energy timers.',
    boundaryHeading: 'The game you always hoped the ads were showing you.',
    boundary: 'Harvest crops, stock your shelves and serve customers. Run Sunny Acres for free. Once you finish Sunny Acres, play Millbrook Bakery for free until your first loaf sells. Afterwards, you can keep playing Sunny Acres for free. With Full Game you can finish Millbrook, then progress through Clover Dairy, Orchard Hill and Snowberry Fell. Full Game is available as a lifetime purchase or a subscription. Designed for iPhone. Requires iOS 26 or later.',
    features: [
      'Harvest, carry, stock and serve: a hands-on farm shop you run yourself.',
      'Hire staff and grow from Sunny Acres to Snowberry Fell in Lapland.',
      'No ads, no gems and no energy timers.',
      'Sunny Acres is free. Millbrook Bakery is free until your first loaf sells. With Full Game, finish Millbrook and work your way through the later towns.'
    ],
    pageFaq: [
      {
        question: 'Is there a real version of the farm game in the ads?',
        answer: 'Farm Mart is a real, playable farm shop game for iPhone, made for people who wanted to play what those farm game ads show. You walk your farmer around, harvest crops, stock the shelves and serve customers yourself.'
      },
      {
        question: 'Does Farm Mart have ads or in-app currency to buy?',
        answer: 'Farm Mart has no ads, no gems and no energy timers. You earn coins by playing, and they cannot be bought.'
      },
      {
        question: 'What is free and what is paid?',
        answer: 'Sunny Acres is entirely free. Millbrook Bakery is free until your first loaf sells. Full Game is paid: it lets you finish Millbrook and continue to Clover Dairy, Orchard Hill and Snowberry Fell, a Christmas town in Lapland. Lanternport, a New Year harbour town, opens on 31 December 2026 to Full Game players who have finished Snowberry Fell.'
      },
      {
        question: 'Is there a subscription, or can I pay once?',
        answer: 'You can choose either. Buy the lifetime unlock once and keep it, or subscribe weekly or monthly. Subscriptions renew automatically until you cancel.'
      },
      {
        question: 'Does Farm Mart work offline?',
        answer: 'Yes, the game plays without a network connection. You need to be online to buy or restore Full Game.'
      },
      {
        question: 'Which iPhones does Farm Mart run on?',
        answer: 'Farm Mart runs on any iPhone with iOS 26 or later. It is available in 11 languages.'
      }
    ],
    privacy: 'Farm Mart has no account, no ads and no tracking. Your save game stays on your iPhone, purchases are handled by Apple and RevenueCat, and anonymous gameplay statistics, which you can turn off, help improve the game.',
    privacyDetails: [],
    privacyUpdated: '4 December 2026',
    privacySections: [
      {
        heading: 'What Farm Mart does not do',
        paragraphs: [
          'Farm Mart has no account or sign-in. It has no ads, and it does not track you. No data is sold or shared for advertising.'
        ]
      },
      {
        heading: 'What stays on your device',
        paragraphs: [
          'Your save game and settings stay on your device.'
        ]
      },
      {
        heading: 'Anonymous gameplay statistics',
        paragraphs: [
          'From version 1.2, Farm Mart sends anonymous gameplay statistics to <a href="https://posthog.com/privacy">PostHog</a>, an analytics service, so we can see which towns and upgrades players reach and improve the game. These include events such as a town being opened or finished, an upgrade bought, or the Full Game screen being shown, together with basic device and app details (device model, iOS version, app version and language).',
          'They are tied only to a random ID created when the app is installed, never to your name, Apple Account, Game Center profile or advertising ID. Your location is not recorded, and nothing you type or see on screen is captured.',
          'You can turn this off at any time in Settings › Share anonymous usage data. Read <a href="https://posthog.com/privacy">PostHog\'s privacy policy</a>.'
        ]
      },
      {
        heading: 'Purchases and RevenueCat',
        paragraphs: [
          'Purchases are processed by Apple. To check whether you have an active subscription or the lifetime unlock, Farm Mart uses <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, a third-party purchase service.',
          'RevenueCat receives an anonymous, randomly generated app user ID, purchase and receipt information (the product, dates, price, and your country or storefront), and basic device and app details (device model, OS version and app version). It is used only to provide and restore purchases. Read <a href="https://www.revenuecat.com/privacy">RevenueCat\'s privacy policy</a>.'
        ]
      },
      {
        heading: 'Game Center',
        paragraphs: [
          'Game Center is optional and run by Apple. If you use it, your scores and achievements go to Apple. The developer does not receive or store your player ID.'
        ]
      },
      {
        heading: 'Children',
        paragraphs: [
          'Farm Mart is suitable for everyone. It does not collect personal information from anyone, including children.'
        ]
      }
    ],
    faq: [
      {
        question: 'What is free, and what does Full Game include?',
        answer: 'Play Sunny Acres for free, then try Millbrook Bakery through your first loaf sale. Full Game unlocks the rest of Millbrook and the later towns. You can unlock it with a one-time lifetime purchase, or with a weekly or monthly auto-renewing subscription. The price for each option is shown on the purchase screen before you buy.'
      },
      {
        question: 'How do I restore my purchases?',
        answer: 'In the game, open Settings and tap Restore Purchases. Use the same Apple Account you bought with.'
      },
      {
        question: 'How do I manage or cancel a subscription?',
        answer: 'On your iPhone, open Settings, tap your name, then tap Subscriptions and choose Farm Mart. Cancel at least 24 hours before the renewal date, or Apple may renew it. A lifetime purchase is not a subscription, so there is nothing to cancel.'
      },
      {
        question: 'Where is my progress saved?',
        answer: 'Your save game and settings stay on your device. There is no account, so if you delete the app, your progress is deleted with it.'
      },
      {
        question: 'Do I need Game Center?',
        answer: 'No. Game Center is optional and run by Apple. Scores and achievements go to Apple, and the developer does not receive or store your player ID.'
      },
      {
        question: 'Which devices does it run on?',
        answer: 'Farm Mart is for iPhone only and needs iOS 26 or later.'
      },
      {
        question: 'Are there ads, gems or energy timers?',
        answer: 'No. Farm Mart has no ads, no gems and no energy timers.'
      }
    ],
    termsUrl: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
    supportEmail: 'marcos@placona.co.uk',
    supportGuidance: 'Include your iPhone model, iOS version, the app version and a short description of what happened.'
  }
];

export function getApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}
