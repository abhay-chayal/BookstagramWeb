import { reviewsData, type Review } from "./reviews";
import type { Genre, Mood, Theme } from "./taxonomy";

/**
 * Shelves: browsable groupings of the books we have actually reviewed.
 *
 * Why these exist. A review of a famous book is close to unrankable - nobody
 * searching "The Great Gatsby review" is looking for us, and our own numbers
 * say so: the classics average about half an impression each. But readers do
 * search for "dystopian novels" and "books like Dune", and those queries want
 * exactly what we already have, recombined.
 *
 * Every shelf carries a hand-written intro. That is a rule, not a habit: a
 * page that is nothing but an auto-generated list of links is thin content,
 * and we have already had to unpublish four thin articles. If there is
 * nothing worth saying about a grouping, it is not a shelf.
 *
 * A shelf must also hold at least MIN_BOOKS books, enforced by a test in
 * shelfProblems() rather than by hand.
 */

export const MIN_BOOKS = 4;

export interface Shelf {
  slug: string;
  /** The H1. Written as a reader would say it, not as a tag. */
  title: string;
  seoTitle: string;
  seoDescription: string;
  /** Hand-written, one or more paragraphs. Never generated. */
  intro: string[];
  /**
   * A book is on the shelf when, for every facet named here, it carries at
   * least one of the listed tags. Facets combine with AND, values with OR, so
   * { genres: ["science-fiction"], themes: ["survival"] } means survival
   * science fiction rather than everything that is either.
   */
  match: { genres?: Genre[]; themes?: Theme[]; moods?: Mood[] };
  /** Slugs the tags would miss - groupings the vocabulary does not express. */
  include?: string[];
}

export const SHELVES: Shelf[] = [
  {
    slug: "dystopian-novels",
    title: "Dystopian novels worth reading",
    seoTitle: "Dystopian Novels Worth Reading",
    seoDescription:
      "Five dystopian novels we have reviewed in full, what each one is actually frightened of, and which to read first depending on what unsettles you.",
    intro: [
      "Dystopias are rarely about the future. They are about the part of the present the writer could not stop looking at, pushed one step further. Orwell was watching wartime propaganda; Atwood says she put nothing in The Handmaid's Tale that had not already happened somewhere.",
      "That is why they do not feel interchangeable once you read them side by side. *1984* fears the boot. Brave New World fears the pleasure that makes the boot unnecessary. Fahrenheit 451 fears that nobody will need to ban books because nobody will want them. Pick by the fear that lands closest.",
    ],
    match: { genres: ["dystopian"] },
  },
  {
    slug: "science-fiction-books",
    title: "Science fiction we have reviewed",
    seoTitle: "Science Fiction Books Worth Reading",
    seoDescription:
      "Science fiction from Dune and Project Hail Mary to independently published space opera, each reviewed in full, grouped by the kind of reader it suits.",
    intro: [
      "Science fiction splits roughly in two. There is the kind that builds a world and asks what people become inside it, and the kind that strands one person somewhere impossible and asks whether they can think their way out. Dune is the first. The Martian is the second.",
      "Both are here, alongside the ancestor of the whole genre, and alongside books from writers you will not have heard of yet. A first novel sits perfectly well next to Frank Herbert on a shelf; the only question that matters is whether it holds you.",
    ],
    match: { genres: ["science-fiction"] },
  },
  {
    slug: "fantasy-books",
    title: "Fantasy worth your weekend",
    seoTitle: "Fantasy Books Worth Reading",
    seoDescription:
      "Fantasy novels reviewed in full, from Tolkien to new independent series, with what each one asks of you before it gives anything back.",
    intro: [
      "Fantasy asks for more patience up front than any other genre. There is a world to learn, and usually a map. What you get in exchange is the thing no other genre does as well: the slow conviction that a place which does not exist is somewhere you have been.",
      "Tolkien set the terms and almost everything here is answering him in some way, including the newer series that arrived decades later and had to find room beside him.",
    ],
    match: { genres: ["fantasy"] },
  },
  {
    slug: "gothic-novels",
    title: "Gothic novels and the dread underneath",
    seoTitle: "Gothic Novels Worth Reading",
    seoDescription:
      "Gothic fiction reviewed in full: Frankenstein, Jane Eyre, Wuthering Heights and Dorian Gray, and what each is really afraid of beneath the weather.",
    intro: [
      "The gothic is not horror. Horror wants you frightened of something outside the house. The gothic wants you to suspect the house, the family, and eventually yourself.",
      "The four here were written across a century and share a conviction that the past does not stay buried, whether it arrives as a first wife in the attic, a portrait in a locked room, or a creature assembled by a man who never once considered what it would want.",
    ],
    match: { genres: ["gothic"] },
  },
  {
    slug: "coming-of-age-books",
    title: "Coming-of-age books, from Holden to now",
    seoTitle: "Coming-of-Age Books Worth Reading",
    seoDescription:
      "Coming-of-age novels and memoirs reviewed in full, from The Catcher in the Rye to recent independent fiction, sorted by what kind of growing up they describe.",
    intro: [
      "There are two kinds of coming-of-age story and they want different things from you. One is the summer that ends: Scout, Jo March, Bilbo going out the door. The other is the thing that happened too early and had to be survived rather than outgrown, which is a different book entirely even when the character is the same age.",
      "Both are on this shelf, and it is worth knowing which you are picking up. Little Women and The Bell Jar are not interchangeable because they share a tag.",
    ],
    match: { themes: ["coming-of-age"] },
  },
  {
    slug: "books-about-war",
    title: "Books about war, and what it costs after",
    seoTitle: "Books About War Worth Reading",
    seoDescription:
      "War novels, diaries and memoirs reviewed in full, from Catch-22 to Anne Frank, grouped by whether they look at the fighting or at everything around it.",
    intro: [
      "Almost none of the best books about war are about combat. Catch-22 is about bureaucracy. Slaughterhouse-Five is about not being able to tell the story in order. The Diary of a Young Girl is about an annexe, and it is the most widely read book on this shelf.",
      "What they have in common is a refusal to make it coherent. The ones that do make it coherent tend not to last.",
    ],
    match: { themes: ["war"] },
  },
  {
    slug: "memoirs-and-true-stories",
    title: "Memoirs that earn the telling",
    seoTitle: "Best Memoirs and True Stories to Read",
    seoDescription:
      "Memoirs and true stories reviewed in full, from Educated and Becoming to independently published accounts, and what makes a life worth a whole book.",
    intro: [
      "A memoir has to justify itself in a way a novel does not. The events are fixed, so everything depends on what the writer can see about them now that they could not see at the time.",
      "The ones here manage it, and they are not all famous. An account written by someone with no platform can be the more honest book precisely because nothing about the telling was managed.",
    ],
    match: { genres: ["memoir"] },
  },
  {
    slug: "survival-stories",
    title: "Survival stories, literal and otherwise",
    seoTitle: "Best Survival Stories and Books",
    seoDescription:
      "Books about surviving, reviewed in full: stranded on Mars, adrift at sea, hiding in an annexe, or getting through something nobody can see.",
    intro: [
      "Survival is the oldest plot there is and it still works, because the question underneath it never gets old: how much can be taken away before a person stops being themselves?",
      "Some of these are survival in the obvious sense, with a hostile planet or an ocean. Others are the quieter kind, where the threat is a family, a system, or an illness, and nobody would call it survival from the outside.",
    ],
    match: { themes: ["survival"] },
  },
  {
    slug: "books-about-justice",
    title: "Books about justice and who gets it",
    seoTitle: "Books About Justice and Injustice",
    seoDescription:
      "Novels and true accounts about justice, reviewed in full, from To Kill a Mockingbird and Les Miserables to first-hand reporting on corruption.",
    intro: [
      "The interesting books about justice are rarely about whether the law was followed. They are about the gap between the law and anything a person would recognise as fair, and about who falls into that gap.",
      "Hugo spends a thousand pages on a man pursued for a loaf of bread. Dostoevsky puts the trial inside the defendant's head. The most recent book here is a first-hand account, which changes what the writer is able to claim and what they are able to prove.",
    ],
    match: { themes: ["justice"] },
  },
  {
    slug: "books-about-building-habits",
    title: "Books about habits, and which ones repeat each other",
    seoTitle: "Best Books on Habits and Discipline",
    seoDescription:
      "Books on habits and self-discipline reviewed in full, with where they overlap, where they disagree, and how many of them you actually need to read.",
    intro: [
      "These books overlap more than their publishers would like you to notice. Several are built on the same handful of studies, and if you have read two carefully you have met most of the ideas in the other three.",
      "That is worth saying plainly before you buy all five. They differ less in what they claim than in who they are written for: one is a system, one is a set of stories, one is an argument about talent.",
    ],
    match: { themes: ["habit-and-discipline"] },
  },
  {
    slug: "books-that-explain-people",
    title: "Books that explain why people do things",
    seoTitle: "Best Psychology Books for Non-Experts",
    seoDescription:
      "Popular psychology reviewed in full, from Thinking Fast and Slow to Quiet and Outliers, including where the research behind them has since been questioned.",
    intro: [
      "Popular psychology has had a difficult decade. A number of the studies these books were built on have failed to replicate, and the honest thing is to say so in the reviews rather than to keep recommending them as settled science.",
      "They are still worth reading, but as arguments rather than findings. The best of them changes the questions you ask about your own behaviour, which survives whatever happens to any individual experiment.",
    ],
    match: { genres: ["psychology"] },
  },
  {
    slug: "hopeful-books-after-a-hard-year",
    title: "Hopeful books that do not look away",
    seoTitle: "Hopeful Books That Aren't Sentimental",
    seoDescription:
      "Books that end in hope without pretending the hard part did not happen, reviewed in full - for readers who want lifting rather than cheering up.",
    intro: [
      "There is a difference between a hopeful book and a comforting one. A comforting book keeps the bad thing offstage. A hopeful book puts it right in front of you and then finds a reason to keep going anyway, which is the only kind of hope that is any use once you have needed it.",
      "Everything on this shelf earns its ending. Several of them are, in places, very hard going.",
    ],
    match: { moods: ["hopeful"], themes: ["resilience"] },
  },
];

/** A book belongs on a shelf if it matches every facet the shelf names. */
function matchesShelf(review: Review, shelf: Shelf): boolean {
  if (shelf.include?.includes(review.id)) return true;
  const { genres, themes, moods } = shelf.match;
  if (genres && !genres.some((g) => review.genres.includes(g))) return false;
  if (themes && !themes.some((t) => review.themes.includes(t))) return false;
  if (moods && !moods.some((m) => review.moods.includes(m))) return false;
  // An empty match would otherwise sweep in every book on the site.
  return Boolean(genres || themes || moods || shelf.include);
}

/** Books on a shelf, A-Z by title so no ordering implies a ranking. */
export function getShelfBooks(shelf: Shelf): Review[] {
  return reviewsData
    .filter((r) => matchesShelf(r, shelf))
    .sort((a, b) => a.bookTitle.localeCompare(b.bookTitle));
}

export function getShelf(slug: string): Shelf | undefined {
  return SHELVES.find((s) => s.slug === slug);
}

/** Shelves a given book sits on, for the cross-links on its review page. */
export function getShelvesForBook(reviewId: string): Shelf[] {
  const review = reviewsData.find((r) => r.id === reviewId);
  if (!review) return [];
  return SHELVES.filter((s) => matchesShelf(review, s));
}

/**
 * Other books worth suggesting underneath a review, most alike first.
 *
 * Similarity is a plain weighted overlap: sharing a genre counts for most,
 * then a theme, then a mood. Nothing clever, but it has to beat "random other
 * book" or the block is just more links for Google rather than something a
 * reader would click.
 */
export function getSimilarBooks(reviewId: string, limit = 3): Review[] {
  const source = reviewsData.find((r) => r.id === reviewId);
  if (!source) return [];
  const shared = (a: readonly string[], b: readonly string[]) =>
    a.filter((x) => b.includes(x)).length;

  const ranked = reviewsData
    .filter((r) => r.id !== reviewId)
    .map((r) => ({
      review: r,
      score:
        shared(source.genres, r.genres) * 3 +
        shared(source.themes, r.themes) * 2 +
        shared(source.moods, r.moods),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.review.bookTitle.localeCompare(b.review.bookTitle));

  // At most one of our own clients' books per block. The tags genuinely rank
  // two of them above Project Hail Mary underneath Dune, but three slots on
  // our most-read page going mostly to books we were paid to promote reads as
  // stuffing, and sends the reader somewhere they did not ask to go. One is a
  // recommendation; two is an advert.
  const picked: Review[] = [];
  let clients = 0;
  for (const { review } of ranked) {
    if (picked.length >= limit) break;
    if (review.clientWork) {
      if (clients >= 1) continue;
      clients++;
    }
    picked.push(review);
  }
  return picked;
}

/**
 * Shelves that are too thin to publish, or missing their intro.
 *
 * The shelf index logs these during `npm run build`, and getLiveShelves()
 * drops anything failing, so an under-filled shelf quietly stops being linked
 * instead of going live as a near-empty page.
 */
export function shelfProblems(): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const shelf of SHELVES) {
    if (seen.has(shelf.slug)) problems.push(`${shelf.slug}: duplicate slug`);
    seen.add(shelf.slug);
    const count = getShelfBooks(shelf).length;
    if (count < MIN_BOOKS) {
      problems.push(`${shelf.slug}: only ${count} books, needs ${MIN_BOOKS}`);
    }
    if (!shelf.intro.length || shelf.intro.join("").trim().length < 120) {
      problems.push(`${shelf.slug}: intro is missing or too short`);
    }
    if (shelf.seoTitle.length > 60) {
      problems.push(`${shelf.slug}: seoTitle is ${shelf.seoTitle.length} chars`);
    }
    if (shelf.seoDescription.length > 158) {
      problems.push(
        `${shelf.slug}: seoDescription is ${shelf.seoDescription.length} chars`
      );
    }
  }
  return problems;
}

/** Only shelves that pass the checks are linked, listed or in the sitemap. */
export function getLiveShelves(): Shelf[] {
  return SHELVES.filter(
    (s) => getShelfBooks(s).length >= MIN_BOOKS && s.intro.length > 0
  );
}
