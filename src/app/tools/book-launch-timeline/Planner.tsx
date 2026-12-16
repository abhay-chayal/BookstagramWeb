"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  LAUNCH_MILESTONES,
  PHASE_BLURBS,
  PHASE_LABELS,
  type LaunchPhase,
} from "@/data/launchTimeline";
import styles from "./Planner.module.css";

const PHASE_ORDER: LaunchPhase[] = [
  "foundation",
  "outreach",
  "buildup",
  "launch",
  "sustain",
];

const DAY_MS = 86_400_000;

/** Midnight local, so day arithmetic never drifts across a timezone offset. */
function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function addDays(base: Date, days: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function relativeLabel(offsetDays: number): string {
  if (offsetDays === 0) return "Launch day";
  const weeks = Math.round(Math.abs(offsetDays) / 7);
  const unit = weeks === 1 ? "week" : "weeks";
  if (offsetDays < 0) {
    return weeks === 0
      ? `${Math.abs(offsetDays)} days before`
      : `${weeks} ${unit} before`;
  }
  return weeks === 0 ? `${offsetDays} days after` : `${weeks} ${unit} after`;
}

export default function Planner() {
  const [launchDate, setLaunchDate] = useState("");
  const [copied, setCopied] = useState(false);

  const today = useMemo(() => startOfDay(new Date()), []);

  const plan = useMemo(() => {
    if (!launchDate) return null;
    const parsed = new Date(`${launchDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return null;

    const launch = startOfDay(parsed);
    const daysUntilLaunch = Math.round((launch.getTime() - today.getTime()) / DAY_MS);

    const milestones = LAUNCH_MILESTONES.map((m) => {
      const date = addDays(launch, m.offsetDays);
      return {
        ...m,
        date,
        // "Missed" only means the date has already gone by, not that the
        // launch is doomed — the copy below says which ones still matter.
        isPast: date.getTime() < today.getTime(),
      };
    });

    // Outreach is the load-bearing milestone; everything else can flex.
    const outreach = milestones.find((m) => m.id === "outreach-start")!;
    const outreachDaysLeft = Math.round(
      (outreach.date.getTime() - today.getTime()) / DAY_MS
    );

    return { launch, daysUntilLaunch, milestones, outreachDaysLeft };
  }, [launchDate, today]);

  const grouped = useMemo(() => {
    if (!plan) return [];
    return PHASE_ORDER.map((phase) => ({
      phase,
      items: plan.milestones.filter((m) => m.phase === phase),
    })).filter((g) => g.items.length > 0);
  }, [plan]);

  async function copyPlan() {
    if (!plan) return;
    const lines = [
      `Book launch plan — launch day ${formatDate(plan.launch)}`,
      "",
      ...grouped.flatMap(({ phase, items }) => [
        PHASE_LABELS[phase].toUpperCase(),
        ...items.map(
          (m) => `  ${formatDate(m.date)} — ${m.title} (${relativeLabel(m.offsetDays)})`
        ),
        "",
      ]),
      "Planner: https://bookstagramclub.shop/tools/book-launch-timeline",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard can be blocked by permissions or a non-secure context.
      setCopied(false);
    }
  }

  return (
    <div className={styles.planner}>
      <div className={styles.inputRow}>
        <label htmlFor="launch-date" className={styles.label}>
          When does your book come out?
        </label>
        <input
          id="launch-date"
          type="date"
          value={launchDate}
          onChange={(e) => {
            setLaunchDate(e.target.value);
            setCopied(false);
          }}
          className={styles.input}
          aria-describedby="launch-date-help"
        />
        <p id="launch-date-help" className={styles.help}>
          Already published? Put in the date it came out &mdash; the after-launch
          section still applies.
        </p>
      </div>

      {plan && (
        <>
          {/* The honest headline: whether there is still time for the one
              milestone that decides how launch week goes. */}
          {plan.outreachDaysLeft < 0 && plan.daysUntilLaunch >= 0 && (
            <div className={`${styles.verdict} ${styles.verdictWarn}`}>
              <h3 className={styles.verdictHeading}>
                You are inside the reviewer window
              </h3>
              <p>
                Ideal ARC outreach for this date was{" "}
                <strong>{Math.abs(plan.outreachDaysLeft)} days ago</strong>. That
                is not fatal, but it changes what is realistic: reviewers who say
                yes now will mostly post after launch day rather than on it.
              </p>
              <p>
                With {plan.daysUntilLaunch} days left, the honest options are to
                push the launch date back, or to launch on schedule and treat
                reviews as a post-launch wave. Both work. Pretending there is
                time for a full ARC cycle does not.
              </p>
            </div>
          )}

          {plan.outreachDaysLeft >= 0 && (
            <div className={`${styles.verdict} ${styles.verdictOk}`}>
              <h3 className={styles.verdictHeading}>
                There is time to do this properly
              </h3>
              <p>
                You have <strong>{plan.outreachDaysLeft} days</strong> before ARC
                outreach needs to start, and {plan.daysUntilLaunch} days until
                launch. That is enough for reviewers to read the book and post in
                launch week rather than a month after it.
              </p>
            </div>
          )}

          {plan.daysUntilLaunch < 0 && (
            <div className={styles.verdict}>
              <h3 className={styles.verdictHeading}>
                This book is already out
              </h3>
              <p>
                The dates before launch have passed, so read them as a checklist
                of what did or did not happen rather than a plan. The
                after-launch section is the part that still has value &mdash;
                most indie sales happen after launch month, not during it.
              </p>
            </div>
          )}

          <div className={styles.summary}>
            <div className={styles.summaryItem}>
              <span className={styles.summaryValue}>{formatDate(plan.launch)}</span>
              <span className={styles.summaryLabel}>Launch day</span>
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryValue}>
                {plan.daysUntilLaunch >= 0 ? plan.daysUntilLaunch : "—"}
              </span>
              <span className={styles.summaryLabel}>Days to go</span>
            </div>
            <div className={styles.summaryItem}>
              <span className={styles.summaryValue}>{LAUNCH_MILESTONES.length}</span>
              <span className={styles.summaryLabel}>Milestones</span>
            </div>
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={copyPlan} className={styles.copyButton}>
              {copied ? "Copied to clipboard" : "Copy the plan"}
            </button>
            <Link href="/contact" className={styles.helpLink}>
              Want us to run it instead?
            </Link>
          </div>

          <div className={styles.timeline}>
            {grouped.map(({ phase, items }) => (
              <section key={phase} className={styles.phase}>
                <div className={styles.phaseHead}>
                  <h3 className={styles.phaseTitle}>{PHASE_LABELS[phase]}</h3>
                  <p className={styles.phaseBlurb}>{PHASE_BLURBS[phase]}</p>
                </div>
                <ol className={styles.list}>
                  {items.map((m) => (
                    <li
                      key={m.id}
                      className={`${styles.item} ${m.isPast ? styles.itemPast : ""}`}
                    >
                      <div className={styles.itemDate}>
                        <span className={styles.itemDateValue}>
                          {formatDate(m.date)}
                        </span>
                        <span className={styles.itemRelative}>
                          {relativeLabel(m.offsetDays)}
                        </span>
                      </div>
                      <div className={styles.itemBody}>
                        <h4 className={styles.itemTitle}>{m.title}</h4>
                        <p className={styles.itemDetail}>{m.detail}</p>
                        {m.note && <p className={styles.itemNote}>{m.note}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
