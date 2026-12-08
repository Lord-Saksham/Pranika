import type {
  BirthdayWish,
  GalleryPhoto,
  KeepsakeProfile,
  MemoryChapter,
} from '../utils/birthdayLogic';

export const HERO_IMAGE_SRC = '/assets/photos/cafe_shoulder.jpg';

export const DEFAULT_PROFILE: KeepsakeProfile = {
  recipientName: 'Pranika',
  senderName: 'Always Yours',
  birthdayMonth: 12,
  birthdayDay: 9,
  turningAge: 18,
  heroTitle: 'Happy 18th Birthday, Praniiiii',
  heroSubtitle:
    'Two years of knowing you, one unforgettable year as best friends, and a lifetime of gratitude for the cutest, loveliest, most gorgeous Dumbo. I truly survived this whole year only because of you.',
  letterSalutation: 'Dearest Praniiiii (my favorite Dumbo),',
  letterBody:
    'Happy 18th Birthday, Pranika. Before the celebrations begin on December 9th, I wanted to build something that holds onto how much you mean to me—and how unbelievably grateful I am that you walked into my life two years ago.\n\nThis past year has been one of the hardest, and the honest truth is that I survived this whole year only because of you. Through every quiet storm, having you as my best friend for this whole year kept me going. You are so effortlessly beautiful, cute, gorgeous, kind, and lovely in ways I don’t even think you realize.\n\nThank you for every ice cream date, every ride where I got to sit right next to you, every time I got to hold your hand on our way somewhere, and every conversation where we can talk about anything and everything. Whether it’s our memories as the absolute best girlfriend there could ever be or our unbreakable bond as best friends today, you know me better than anyone else—and I’m so proud of the person you are turning eighteen.',
  letterSignoff: 'With all my love on your 18th,',
};

export const DEFAULT_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-hug',
    src: '/assets/photos/blurred_hug.jpg',
    title: 'The Warmest Hug in Motion',
    caption: 'Slightly blurred on film, completely clear in my heart—the kind of hug that makes an entire year feel survivable.',
    dateLabel: 'June 25, 2026',
    location: 'Evening Hangout',
    category: 'golden-chapters',
    featured: true,
  },
  {
    id: 'photo-cafe-shoulder',
    src: '/assets/photos/cafe_shoulder.jpg',
    title: 'Leaning In at Our Table',
    caption: 'Your head on my shoulder, that warm smile of yours, and zero rush to be anywhere else.',
    dateLabel: 'July 1, 2026',
    location: 'Our Hangout Spot',
    category: 'golden-chapters',
  },
  {
    id: 'photo-dumbo-squish',
    src: '/assets/photos/dumbo_squish.jpg',
    title: 'My Cute Little Dumbo',
    caption: 'Squishing your cheeks mid-ice-cream date—my favorite view and my favorite laugh.',
    dateLabel: 'Ice Cream Date',
    location: 'Doodh-Jalebi Stand',
    category: 'best-friends',
  },
  {
    id: 'photo-bright-smiles',
    src: '/assets/photos/bright_smiles.jpg',
    title: 'That Smile That Lights Everything Up',
    caption: 'The smile that always makes me feel warm, giddy, and genuinely happy no matter how rough my week was.',
    dateLabel: 'July 10, 2026',
    location: 'Afternoon Stroll',
    category: 'golden-chapters',
  },
  {
    id: 'photo-pranika-cone',
    src: '/assets/photos/pranika_ice_cream.jpg',
    title: 'Cute, Lovely & Gorgeous Praniiiii',
    caption: 'Just you, an ice cream cone, and that effortless beauty that makes me catch myself staring every single time.',
    dateLabel: 'Ice Cream Date',
    location: 'Afternoon Treat',
    category: 'best-friends',
  },
  {
    id: 'photo-two-cones',
    src: '/assets/photos/two_ice_creams.jpg',
    title: 'Two Cones, Endless Laughs',
    caption: 'Sharing ice cream cones and turning a simple afternoon into one of my favorite memories of the whole year.',
    dateLabel: 'Ice Cream Date',
    location: 'Outside Together',
    category: 'adventures',
  },
  {
    id: 'photo-cheek-to-cheek',
    src: '/assets/photos/cheek_to_cheek.jpg',
    title: 'Side by Side in the Sun',
    caption: 'Right next to you with the wind in your hair—two years in and still my favorite person to hang out with.',
    dateLabel: 'July 10, 2026',
    location: 'Day Out Together',
    category: 'best-friends',
  },
  {
    id: 'photo-rickshaw',
    src: '/assets/photos/rickshaw_selfie.jpg',
    title: 'Every Ride Together',
    caption: 'Hair in your face, leaning close in the back seat, laughing over inside jokes on the way.',
    dateLabel: 'July 10, 2026',
    location: 'On the Road',
    category: 'adventures',
  },
  {
    id: 'photo-head-pat',
    src: '/assets/photos/head_pat.jpg',
    title: 'The Gentle Head-Pat Moment',
    caption: 'The softest care—patting my head while we sat sharing ice cream, making everything feel calm.',
    dateLabel: 'Ice Cream Date',
    location: 'Quiet Moment',
    category: 'best-friends',
  },
  {
    id: 'photo-mirror',
    src: '/assets/photos/mirror_hangout.jpg',
    title: 'Mirror Check on Our Hangout',
    caption: 'Sneaking a mirror photo from behind during one of our classic wandering shopping hangouts.',
    dateLabel: 'Weekend Hangout',
    location: 'Shoppers Stop',
    category: 'adventures',
  },
];

export const DEFAULT_MEMORIES: MemoryChapter[] = [
  {
    id: 'mem-1',
    chapterNumber: '01',
    title: 'Surviving This Whole Year Only Because of You',
    dateLabel: '1 Year as Best Friends',
    mood: 'My Safe Place',
    summary: 'Two years of knowing you, and one full year of best friendship that carried me through everything.',
    story:
      'People don’t always see how much someone can quietly save your year just by staying in your corner. Being your best friend for this past year—after knowing you for two—is the exact reason I survived this whole year. You know more about me than anyone else in the world, and every day felt lighter because you were in it.',
    favoriteCount: 18,
    isFavorited: true,
  },
  {
    id: 'mem-2',
    chapterNumber: '02',
    title: 'Ice Cream Dates & Dumbo Moments',
    dateLabel: 'Our Favorite Dates',
    mood: 'Cute & Playful',
    summary: 'Two ice cream cones, squished cheeks, gentle head pats, and laughing like nobody was watching.',
    story:
      'Whether you were making silly faces while I squished your cheeks or patting my head while I held my cone with my eyes closed, those simple ice cream dates are memories I replay whenever I need a smile. Nobody is cuter or lovelier than you are without even trying.',
    favoriteCount: 18,
    isFavorited: true,
  },
  {
    id: 'mem-3',
    chapterNumber: '03',
    title: 'Holding Your Hand & Talking About Everything',
    dateLabel: 'Sweetest Chapter',
    mood: 'Close & Real',
    summary: 'From being the absolute best girlfriend there could ever be to talking about anything and everything.',
    story:
      'Every ride we took, every time I got to hold your hand when we were going somewhere, and every hour we spent talking about anything and everything—you gave me memories I will always treasure. I love how close we are and how no one else even knows how much I truly love you.',
    favoriteCount: 16,
    isFavorited: true,
  },
  {
    id: 'mem-4',
    chapterNumber: '04',
    title: 'Happy 18th Birthday, Praniiiii',
    dateLabel: 'December 9',
    mood: 'Turning Eighteen',
    summary: 'To the most gorgeous, smart, kind, caring girl—a whole bright chapter at eighteen waits for you.',
    story:
      'Watching your creativity and every single one of your creations, seeing what an amazingly good daughter, wonderful sister, and veryyyyy good friend you are—it makes me so proud of you. Keep smiling that warm, giddy smile as you turn 18, Dumbo.',
    favoriteCount: 18,
    isFavorited: true,
  },
];

export const DEFAULT_WISHES: BirthdayWish[] = [
  {
    id: 'wish-1',
    author: 'From Your Best Friend',
    relation: 'Always grateful for you',
    message:
      'Happy 18th, Praniiiii! I survived this whole year only because of you—thank you for being my Dumbo, my favorite person, and my whole comfort zone.',
    dateLabel: 'Dec 9, 2026',
  },
  {
    id: 'wish-2',
    author: 'For My Favorite Smile',
    relation: 'Chapter 18',
    message:
      'You are genuinely so beautiful, cute, lovely, smart, and caring. Never stop letting me stare at you when you smile like that.',
    dateLabel: 'Dec 9, 2026',
  },
  {
    id: 'wish-3',
    author: 'To Two Years & Counting',
    relation: '2 Years Known · 1 Year Best Friends',
    message:
      'Here’s to more ice cream cones, more spontaneous rides, holding hands on the way somewhere, and talking about everything at eighteen.',
    dateLabel: 'Dec 9, 2026',
  },
];

export const EIGHTEEN_REASONS: string[] = [
  'You are Cute, Lovely, Gorgeous, smart, lovely, kind, and caring.',
  'I love that no one knows how much I truly love her.',
  'I love her creativity and every single one of her creations.',
  'I love that she lets me know everything about her too.',
  'I love how you let me stare at you, I know that you know.',
  'I love how you let me know every single part of your body.',
  "She's a Veryyyyyy Good Friend.",
  'An amazingly good Daughter.',
  'A wonderful Sister.',
  'The absolute best Girlfriend there could ever be.',
  'I love how we can talk about anything and everything together.',
  'I love your beautiful smile, the smile that makes me feel so warm and giddy and happy.',
  'I love that you are mine.',
  'You are literally Pranika.',
  "I love her hands, the hands that I sometimes get to hold when we're going somewhere.",
  'I love how close we are.',
  'I love that she knows the most about me than anyone else does.',
  'I love her.',
];
