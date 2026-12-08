import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterGalleryItems,
  getCountdownBreakdown,
  getNextBirthdayTarget,
  validateMemoryInput,
  validatePhotoInput,
  validateProfileInput,
  validateWishInput,
  type GalleryPhoto,
} from './birthdayLogic';

test('getNextBirthdayTarget returns same day in birthday mode on Dec 9', () => {
  const dec9 = new Date(2026, 11, 9, 14, 30, 0);
  const result = getNextBirthdayTarget(dec9, 12, 9);
  assert.equal(result.isBirthdayToday, true);
  assert.equal(result.targetYear, 2026);
});

test('getNextBirthdayTarget rolls over to next year after Dec 9', () => {
  const dec10 = new Date(2026, 11, 10, 9, 0, 0);
  const result = getNextBirthdayTarget(dec10, 12, 9);
  assert.equal(result.isBirthdayToday, false);
  assert.equal(result.targetYear, 2027);
});

test('getCountdownBreakdown calculates exact remaining time before Dec 9', () => {
  const dec8Evening = new Date(2026, 11, 8, 22, 30, 45);
  const breakdown = getCountdownBreakdown(dec8Evening, 12, 9, 18);
  assert.equal(breakdown.isBirthdayToday, false);
  assert.equal(breakdown.days, 0);
  assert.equal(breakdown.hours, 1);
  assert.equal(breakdown.minutes, 29);
  assert.equal(breakdown.seconds, 15);
  assert.equal(breakdown.turningAge, 18);
});

test('filterGalleryItems returns all items or filters by category', () => {
  const sample: GalleryPhoto[] = [
    {
      id: '1',
      src: '/a.jpg',
      title: 'A',
      caption: 'A',
      dateLabel: 'May 2025',
      location: 'Park',
      category: 'best-friends',
    },
    {
      id: '2',
      src: '/b.jpg',
      title: 'B',
      caption: 'B',
      dateLabel: 'June 2025',
      location: 'Pier',
      category: 'golden-chapters',
    },
  ];
  assert.equal(filterGalleryItems(sample, 'all').length, 2);
  assert.equal(filterGalleryItems(sample, 'golden-chapters').length, 1);
  assert.equal(filterGalleryItems(sample, 'golden-chapters')[0].id, '2');
});

test('validateWishInput rejects empty author or short message and accepts valid note', () => {
  assert.equal(validateWishInput('', 'Happy 18th birthday!').valid, false);
  assert.equal(validateWishInput('Sam', 'Hi').valid, false);
  assert.equal(validateWishInput('Sam', 'Wishing you the brightest 18th birthday ever.').valid, true);
});

test('validateMemoryInput validates title and story length', () => {
  assert.equal(validateMemoryInput('Hi', 'Short').valid, false);
  assert.equal(validateMemoryInput('Rainy Walk', 'We shared one tiny umbrella and laughed all the way home.').valid, true);
});

test('validatePhotoInput checks mime type and file size', () => {
  assert.equal(validatePhotoInput('Sunset', 1024, 'text/plain').valid, false);
  assert.equal(validatePhotoInput('Sunset', 10 * 1024 * 1024, 'image/jpeg').valid, false);
  assert.equal(validatePhotoInput('Sunset', 500 * 1024, 'image/png').valid, true);
});

test('validateProfileInput requires recipient name, sender name, and letter body', () => {
  assert.equal(validateProfileInput({ recipientName: '', senderName: 'Me', letterBody: 'A long heartfelt letter here.' }).valid, false);
  assert.equal(validateProfileInput({ recipientName: 'Her', senderName: 'Me', letterBody: 'Happy 18th birthday to my favorite person in the world.' }).valid, true);
});
