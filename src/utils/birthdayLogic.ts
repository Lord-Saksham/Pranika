export type GalleryCategory = 'all' | 'best-friends' | 'golden-chapters' | 'adventures';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  dateLabel: string;
  location: string;
  category: Exclude<GalleryCategory, 'all'>;
  featured?: boolean;
  isUserUploaded?: boolean;
}

export interface MemoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  dateLabel: string;
  mood: string;
  summary: string;
  story: string;
  favoriteCount: number;
  isFavorited: boolean;
}

export interface BirthdayWish {
  id: string;
  author: string;
  relation: string;
  message: string;
  dateLabel: string;
}

export interface KeepsakeProfile {
  recipientName: string;
  senderName: string;
  birthdayMonth: number; // 1-12
  birthdayDay: number; // 1-31
  turningAge: number;
  heroTitle: string;
  heroSubtitle: string;
  letterSalutation: string;
  letterBody: string;
  letterSignoff: string;
}

export interface CountdownBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayToday: boolean;
  targetYear: number;
  turningAge: number;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function getNextBirthdayTarget(
  now: Date,
  month = 12,
  day = 9
): { target: Date; isBirthdayToday: boolean; targetYear: number } {
  const year = now.getFullYear();
  const isBirthdayToday = now.getMonth() + 1 === month && now.getDate() === day;

  if (isBirthdayToday) {
    return {
      target: new Date(year, month - 1, day, 0, 0, 0, 0),
      isBirthdayToday: true,
      targetYear: year,
    };
  }

  let target = new Date(year, month - 1, day, 0, 0, 0, 0);
  if (now.getTime() > target.getTime()) {
    target = new Date(year + 1, month - 1, day, 0, 0, 0, 0);
  }

  return {
    target,
    isBirthdayToday: false,
    targetYear: target.getFullYear(),
  };
}

export function getCountdownBreakdown(
  now: Date,
  month = 12,
  day = 9,
  turningAge = 18
): CountdownBreakdown {
  const { target, isBirthdayToday, targetYear } = getNextBirthdayTarget(now, month, day);

  if (isBirthdayToday) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isBirthdayToday: true,
      targetYear,
      turningAge,
    };
  }

  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isBirthdayToday: false,
    targetYear,
    turningAge,
  };
}

export function filterGalleryItems(
  photos: GalleryPhoto[],
  category: GalleryCategory
): GalleryPhoto[] {
  if (category === 'all') {
    return photos;
  }
  return photos.filter((photo) => photo.category === category);
}

export function getCategoryLabel(category: Exclude<GalleryCategory, 'all'>): string {
  switch (category) {
    case 'best-friends':
      return 'Best Friends';
    case 'golden-chapters':
      return 'Golden Chapters';
    case 'adventures':
      return 'Adventures';
  }
}

export function validateWishInput(author: string, message: string): ValidationResult {
  const trimmedAuthor = author.trim();
  const trimmedMessage = message.trim();

  if (!trimmedAuthor) {
    return { valid: false, error: 'Please write your name before posting a birthday note.' };
  }
  if (trimmedAuthor.length > 50) {
    return { valid: false, error: 'Name must be 50 characters or fewer.' };
  }
  if (trimmedMessage.length < 6) {
    return { valid: false, error: 'Please write at least a short sentence (6+ characters).' };
  }
  if (trimmedMessage.length > 400) {
    return { valid: false, error: 'Message must be 400 characters or fewer.' };
  }
  return { valid: true };
}

export function validateMemoryInput(title: string, story: string): ValidationResult {
  const trimmedTitle = title.trim();
  const trimmedStory = story.trim();

  if (trimmedTitle.length < 3) {
    return { valid: false, error: 'Memory title must be at least 3 characters.' };
  }
  if (trimmedStory.length < 12) {
    return { valid: false, error: 'Please share a bit more of the memory (12+ characters).' };
  }
  return { valid: true };
}

export function validatePhotoInput(
  title: string,
  fileSizeBytes: number,
  mimeType: string
): ValidationResult {
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < 2) {
    return { valid: false, error: 'Please enter a short title for this photo.' };
  }
  if (!mimeType.startsWith('image/')) {
    return { valid: false, error: 'Please choose a valid image file (JPG, PNG, or WebP).' };
  }
  const maxBytes = 5 * 1024 * 1024;
  if (fileSizeBytes > maxBytes) {
    return { valid: false, error: 'Photo size must be under 5 MB.' };
  }
  return { valid: true };
}

export function validateProfileInput(profile: Pick<KeepsakeProfile, 'recipientName' | 'senderName' | 'letterBody'>): ValidationResult {
  if (!profile.recipientName.trim()) {
    return { valid: false, error: 'Please enter her name.' };
  }
  if (!profile.senderName.trim()) {
    return { valid: false, error: 'Please enter your name.' };
  }
  if (profile.letterBody.trim().length < 20) {
    return { valid: false, error: 'The birthday letter should be at least 20 characters.' };
  }
  return { valid: true };
}
