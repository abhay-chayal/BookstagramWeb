/**
 * Working-back schedule for an indie book launch.
 *
 * The spine of this is ARC lead time. A bookstagrammer who agrees to read a
 * book needs weeks, not days: they have a queue, they read around a job, and
 * a reviewer asked for a post in five days either says no or skims. Outreach
 * at eight weeks is what makes reviews land in launch week; outreach at two
 * weeks is what makes a launch quiet. Every other milestone is placed around
 * that constraint.
 *
 * These are offsets in days from launch day — negative before, positive
 * after. They are a planning default drawn from how campaigns are actually
 * sequenced, not a measured finding, and `note` says plainly where a date is
 * a judgement call rather than a hard deadline.
 */

export type LaunchPhase = "foundation" | "outreach" | "buildup" | "launch" | "sustain";

export interface LaunchMilestone {
  id: string;
  /** Days relative to launch day. Negative = before. */
  offsetDays: number;
  phase: LaunchPhase;
  title: string;
  detail: string;
  /** Shown as a caveat where the timing is a judgement call. */
  note?: string;
}

export const PHASE_LABELS: Record<LaunchPhase, string> = {
  foundation: "Foundation",
  outreach: "Reviewer outreach",
  buildup: "Build-up",
  launch: "Launch week",
  sustain: "After launch",
};

export const PHASE_BLURBS: Record<LaunchPhase, string> = {
  foundation: "Things that must be finished before anyone else can help you.",
  outreach: "The part that decides whether launch week is loud or quiet.",
  buildup: "Turning an announcement into anticipation.",
  launch: "The week itself.",
  sustain: "What stops a launch from being a single day.",
};

export const LAUNCH_MILESTONES: LaunchMilestone[] = [
  {
    id: "manuscript-lock",
    offsetDays: -84,
    phase: "foundation",
    title: "Lock the manuscript",
    detail:
      "Final proofread done and the interior files signed off. Nothing after this point should change the text, because everything downstream quotes it.",
    note: "Twelve weeks is comfortable rather than mandatory. The hard rule is that it is locked before ARCs go out.",
  },
  {
    id: "cover-final",
    offsetDays: -80,
    phase: "foundation",
    title: "Finalise the cover",
    detail:
      "Front cover at full resolution, plus a square crop and a vertical crop. Almost every piece of promotion you will make is built on the cover, so a late change is expensive.",
  },
  {
    id: "author-presence",
    offsetDays: -77,
    phase: "foundation",
    title: "Get the author account ready",
    detail:
      "Bio, profile photo, a link that works, and enough posts that a reviewer landing on the profile sees an author rather than an empty grid.",
    note: "If the account is brand new, start this earlier — an account with three posts converts badly.",
  },
  {
    id: "arc-ready",
    offsetDays: -70,
    phase: "foundation",
    title: "Have ARC copies ready",
    detail:
      "A clean ebook ARC (EPUB and PDF) and, if you are posting physical copies, printed proofs in hand. Mark them clearly as advance copies.",
  },
  {
    id: "reviewer-list",
    offsetDays: -66,
    phase: "outreach",
    title: "Build the reviewer list",
    detail:
      "Find accounts that actually read your genre and check their recent posts. Thirty well-matched accounts beat three hundred scattershot ones.",
  },
  {
    id: "outreach-start",
    offsetDays: -56,
    phase: "outreach",
    title: "Start ARC outreach",
    detail:
      "Eight weeks out. This is the milestone the whole schedule is built around: a reviewer needs time to get the book into their queue, read it, and make a post.",
    note: "The single most common reason a launch lands flat is outreach starting at two or three weeks.",
  },
  {
    id: "outreach-followup",
    offsetDays: -42,
    phase: "outreach",
    title: "Follow up once",
    detail:
      "One polite follow-up to anyone who did not reply, and confirm receipt with everyone who said yes. Once — a second chase costs you the relationship.",
  },
  {
    id: "preorder",
    offsetDays: -42,
    phase: "buildup",
    title: "Open pre-orders",
    detail:
      "If you are using a pre-order, have the page live with final cover, description and price so every post from here can point somewhere real.",
    note: "Pre-orders help visibility on some stores and do very little on others. Optional, not required.",
  },
  {
    id: "cover-reveal",
    offsetDays: -35,
    phase: "buildup",
    title: "Cover reveal",
    detail:
      "The first proper announcement. Give reviewers the assets a day early so some of them post alongside you rather than after you.",
  },
  {
    id: "content-ramp",
    offsetDays: -28,
    phase: "buildup",
    title: "Begin the content ramp",
    detail:
      "Quote graphics, theme posts, a short piece about why you wrote it. Enough that a reader meeting the book for the first time can tell what it is.",
  },
  {
    id: "newsletter",
    offsetDays: -21,
    phase: "buildup",
    title: "Tell your own list",
    detail:
      "Email anyone who already said they wanted to hear from you. This is the highest-converting audience you have and it is easy to forget.",
  },
  {
    id: "reviews-land",
    offsetDays: -14,
    phase: "buildup",
    title: "Early reviews start appearing",
    detail:
      "If outreach went out at eight weeks, the first posts show up around now. Save them — they become launch-week material.",
    note: "Approximate. Reviewers post on their own schedule, and chasing a specific date rarely works.",
  },
  {
    id: "launch-assets",
    offsetDays: -10,
    phase: "launch",
    title: "Prepare and schedule launch week",
    detail:
      "Every launch-week post written, designed and queued before the week begins. Trying to make content during launch week is how launch week gets away from you.",
  },
  {
    id: "reviewer-reminder",
    offsetDays: -5,
    phase: "launch",
    title: "Remind confirmed reviewers",
    detail:
      "Tell everyone who agreed when the book is out and ask them to post in launch week if they can. Send the links and the assets with the message.",
  },
  {
    id: "launch-day",
    offsetDays: 0,
    phase: "launch",
    title: "Launch day",
    detail:
      "Your own announcement, stories through the day, and reviewers posting in the same window. Clustered posts read as momentum; spread-out posts read as nothing.",
  },
  {
    id: "launch-week",
    offsetDays: 4,
    phase: "launch",
    title: "Keep posting through the week",
    detail:
      "Share what reviewers are saying, answer every comment, and keep the book visible. Most launches go quiet on day two.",
  },
  {
    id: "thank-you",
    offsetDays: 8,
    phase: "sustain",
    title: "Thank everyone who posted",
    detail:
      "Individually, by name. These are the people you will want again for the next book, and almost nobody does this.",
  },
  {
    id: "review-asks",
    offsetDays: 14,
    phase: "sustain",
    title: "Ask readers for store reviews",
    detail:
      "Two weeks in, the people who bought at launch have finished the book. This is the moment to ask for a review where it affects discovery.",
  },
  {
    id: "roundup",
    offsetDays: 28,
    phase: "sustain",
    title: "Pull the coverage together",
    detail:
      "Collect the reviews and posts in one place — a page, a highlight, a pinned post. It is the proof you show the next reviewer you approach.",
  },
  {
    id: "review-campaign",
    offsetDays: 45,
    phase: "sustain",
    title: "Decide what happens next",
    detail:
      "Look at what actually moved: which posts, which accounts, which genre tags. Then choose whether to keep promoting this book or start on the next one.",
    note: "A launch is not the end of a book's life. Most indie sales happen after launch month, not during it.",
  },
];
