/**
 * The vocabulary every reviewed book is tagged with.
 *
 * This lives apart from reviews.ts and shelves.ts because both import it and
 * a shared file is the only way to avoid an import cycle.
 *
 * Each list is closed on purpose. The types below are derived from these
 * arrays, so a typo in a tag is a compile error rather than a book that
 * quietly disappears from every shelf it should be on. Adding a value is
 * deliberate: add it here first, and only when at least a few books need it.
 * A tag that fits one book is not a tag, it is a note.
 */

export const GENRES = [
  "literary-fiction",
  "classic-literature",
  "science-fiction",
  "fantasy",
  "dystopian",
  "gothic",
  "thriller",
  "historical-fiction",
  "memoir",
  "history",
  "psychology",
  "personal-development",
  "business",
] as const;

export const THEMES = [
  "coming-of-age",
  "survival",
  "justice",
  "identity",
  "love",
  "family",
  "grief",
  "power",
  "freedom",
  "war",
  "class",
  "ambition",
  "mortality",
  "resilience",
  "friendship",
  "habit-and-discipline",
  "leadership",
  "money",
  "mental-health",
  "purpose",
] as const;

/** How the book feels to read, which is how readers actually choose one. */
export const MOODS = [
  "haunting",
  "hopeful",
  "bleak",
  "comforting",
  "propulsive",
  "contemplative",
  "funny",
  "romantic",
  "inspiring",
  "epic",
] as const;

export type Genre = (typeof GENRES)[number];
export type Theme = (typeof THEMES)[number];
export type Mood = (typeof MOODS)[number];

/** Human-readable names. Only needed where a slug would read badly. */
export const GENRE_LABELS: Record<Genre, string> = {
  "literary-fiction": "Literary fiction",
  "classic-literature": "Classic literature",
  "science-fiction": "Science fiction",
  fantasy: "Fantasy",
  dystopian: "Dystopian",
  gothic: "Gothic",
  thriller: "Thriller",
  "historical-fiction": "Historical fiction",
  memoir: "Memoir",
  history: "History",
  psychology: "Psychology",
  "personal-development": "Personal development",
  business: "Business",
};

export const THEME_LABELS: Record<Theme, string> = {
  "coming-of-age": "Coming of age",
  survival: "Survival",
  justice: "Justice",
  identity: "Identity",
  love: "Love",
  family: "Family",
  grief: "Grief",
  power: "Power",
  freedom: "Freedom",
  war: "War",
  class: "Class",
  ambition: "Ambition",
  mortality: "Mortality",
  resilience: "Resilience",
  friendship: "Friendship",
  "habit-and-discipline": "Habit and discipline",
  leadership: "Leadership",
  money: "Money",
  "mental-health": "Mental health",
  purpose: "Purpose",
};

export const MOOD_LABELS: Record<Mood, string> = {
  haunting: "Haunting",
  hopeful: "Hopeful",
  bleak: "Bleak",
  comforting: "Comforting",
  propulsive: "Propulsive",
  contemplative: "Contemplative",
  funny: "Funny",
  romantic: "Romantic",
  inspiring: "Inspiring",
  epic: "Epic",
};
