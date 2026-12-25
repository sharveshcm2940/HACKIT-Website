import React from 'react';
import { storyboardActs, type StoryboardAct } from '../content/content';

type RowKind = 'act' | 'meal' | 'mentor' | 'deadline';

interface CallSheetRow {
  id: string;
  kind: RowKind;
  time: string;
  actNumber: string;
  title: string;
  subtitle?: string;
  description: string;
  deliverable?: string;
  location: string;
}

const getAct = (actNumber: string): StoryboardAct | undefined =>
  storyboardActs.find((act) => act.actNumber === actNumber);

const makeActRow = (actNumber: string): CallSheetRow | null => {
  const act = getAct(actNumber);
  if (!act) return null;

  return {
    id: act.actNumber,
    kind: 'act',
    time: '[TO BE ADDED]',
    actNumber: act.actNumber,
    title: act.actTitle,
    subtitle: act.stageSubtitle,
    description: act.scriptNotes,
    deliverable: act.deliverableFocus,
    location: '[TO BE ADDED]',
  };
};

const DAY_1_ROWS: CallSheetRow[] = [
  makeActRow('ACT 01'),
  {
    id: 'day1-meal',
    kind: 'meal',
    time: '[TO BE ADDED]',
    actNumber: 'BREAK',
    title: 'Meal break',
    description: '[TO BE ADDED]',
    location: '[TO BE ADDED]',
  },
  makeActRow('ACT 02'),
  {
    id: 'day1-mentor',
    kind: 'mentor',
    time: '[TO BE ADDED]',
    actNumber: 'REVIEW',
    title: 'Mentor round',
    description: '[TO BE ADDED]',
    location: '[TO BE ADDED]',
  },
  makeActRow('ACT 03'),
].filter((row): row is CallSheetRow => row !== null);

const DAY_2_ROWS: CallSheetRow[] = [
  {
    id: 'day2-meal',
    kind: 'meal',
    time: '[TO BE ADDED]',
    actNumber: 'BREAK',
    title: 'Meal break',
    description: '[TO BE ADDED]',
    location: '[TO BE ADDED]',
  },
  {
    id: 'day2-mentor',
    kind: 'mentor',
    time: '[TO BE ADDED]',
    actNumber: 'REVIEW',
    title: 'Mentor round',
    description: '[TO BE ADDED]',
    location: '[TO BE ADDED]',
  },
  makeActRow('ACT 04'),
  {
    id: 'day2-deadline',
    kind: 'deadline',
    time: '[TO BE ADDED]',
    actNumber: 'CUTOFF',
    title: 'Submission deadline',
    description: '[TO BE ADDED]',
    location: '[TO BE ADDED]',
  },
  makeActRow('ACT 05'),
  makeActRow('ACT 06'),
].filter((row): row is CallSheetRow => row !== null);

const ROW_META: Record<
  RowKind,
  {
    label: string;
    rowClass: string;
    badgeClass: string;
    numberClass: string;
    subtextClass: string;
  }
> = {
  act: {
    label: 'Act',
    rowClass: 'border-l-4 border-l-[#17120E] bg-[#E9DFC8] text-[#17120E]',
    badgeClass: 'border border-[#17120E] bg-[#17120E] text-[#E9DFC8]',
    numberClass: 'text-[#17120E]',
    subtextClass: 'text-[#17120E]/85',
  },
  meal: {
    label: 'Meal',
    rowClass: 'border-l-4 border-l-[#C8932F] bg-[#DFC896] text-[#17120E]',
    badgeClass: 'border border-[#17120E] bg-[#C8932F] text-[#17120E]',
    numberClass: 'text-[#17120E]',
    subtextClass: 'text-[#17120E]',
  },
  mentor: {
    label: 'Mentor round',
    rowClass: 'border-l-4 border-l-[#C8932F] bg-[#17120E] text-[#E9DFC8]',
    badgeClass: 'border border-[#C8932F] bg-[#E9DFC8] text-[#17120E]',
    numberClass: 'text-[#C8932F]',
    subtextClass: 'text-[#E9DFC8]',
  },
  deadline: {
    label: 'Submission deadline',
    rowClass: 'border-l-4 border-l-[#A8201A] bg-[#DFC3BD] text-[#17120E]',
    badgeClass: 'border border-[#17120E] bg-[#A8201A] text-[#E9DFC8]',
    numberClass: 'text-[#17120E]',
    subtextClass: 'text-[#17120E]',
  },
};

const DayTable: React.FC<{
  id: string;
  heading: string;
  dateLabel: string;
  rows: CallSheetRow[];
}> = ({ id, heading, dateLabel, rows }) => (
  <div aria-labelledby={id}>
    {/* Day header bar */}
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-x-2 border-t-2 border-[#17120E] bg-[#17120E] px-4 py-3 text-[#E9DFC8] sm:px-6">
      <h3
        id={id}
        className="script-library-heading text-2xl leading-none text-[#E9DFC8] sm:text-3xl"
      >
        {heading}
      </h3>
      <p className="text-sm font-semibold text-[#C8932F]">{dateLabel}</p>
    </div>

    {/* Desktop column headers */}
    <div
      className="hidden border-x-2 border-t border-[#17120E] bg-[#E9DFC8] text-xs font-bold text-[#17120E] md:grid md:grid-cols-[150px_130px_220px_minmax(0,1fr)_170px]"
      aria-hidden="true"
    >
      <div className="border-r border-[#17120E]/25 px-4 py-2.5">Time</div>
      <div className="border-r border-[#17120E]/25 px-4 py-2.5">Act</div>
      <div className="border-r border-[#17120E]/25 px-4 py-2.5">Act name</div>
      <div className="border-r border-[#17120E]/25 px-4 py-2.5">
        What happens
      </div>
      <div className="px-4 py-2.5">Where</div>
    </div>

    {/* Rows */}
    <ol className="divide-y divide-[#17120E]/30 border-2 border-[#17120E]">
      {rows.map((row) => {
        const meta = ROW_META[row.kind];
        return (
          <li
            key={row.id}
            className={`${meta.rowClass} grid gap-2 px-4 py-4 md:grid-cols-[150px_130px_220px_minmax(0,1fr)_170px] md:gap-0 md:p-0`}
          >
            {/* Time (sits above act name on mobile) */}
            <div className="flex flex-wrap items-center justify-between gap-2 md:block md:border-r md:border-[#17120E]/20 md:px-4 md:py-4">
              <p className="text-sm font-bold tabular-nums">{row.time}</p>
              <span
                className={`inline-block px-2 py-0.5 text-xs font-bold md:mt-2 ${meta.badgeClass}`}
              >
                {meta.label}
              </span>
            </div>

            {/* Act number */}
            <div className="md:border-r md:border-[#17120E]/20 md:px-4 md:py-4">
              <span
                className={`text-sm font-bold tabular-nums ${meta.numberClass}`}
              >
                {row.actNumber}
              </span>
            </div>

            {/* Act name & stage subtitle */}
            <div className="md:border-r md:border-[#17120E]/20 md:px-4 md:py-4">
              <h4 className="script-library-heading text-2xl leading-tight">
                {row.title}
              </h4>
              {row.subtitle && (
                <p className={`mt-1 text-sm font-medium ${meta.subtextClass}`}>
                  {row.subtitle}
                </p>
              )}
            </div>

            {/* What happens (full text, no truncation) */}
            <div className="md:border-r md:border-[#17120E]/20 md:px-4 md:py-4">
              <p className="text-sm font-semibold md:sr-only">What happens</p>
              <p className="mt-0.5 text-sm leading-6 sm:text-base sm:leading-7 md:mt-0">
                {row.description}
              </p>
              {row.deliverable && (
                <p className={`mt-2 text-xs font-semibold sm:text-sm ${meta.subtextClass}`}>
                  Focus: {row.deliverable}
                </p>
              )}
            </div>

            {/* Where */}
            <div className="border-t border-[#17120E]/20 pt-2 md:border-t-0 md:px-4 md:py-4">
              <span className="text-xs font-bold md:sr-only">Where: </span>
              <span className="text-sm font-semibold">{row.location}</span>
            </div>
          </li>
        );
      })}
    </ol>
  </div>
);

export const StoryboardTimelineSection: React.FC = () => {
  return (
    <section
      id="timeline"
      aria-labelledby="call-sheet-heading"
      className="script-library-body w-full border-y-4 border-[#17120E] bg-[#E9DFC8] text-[#17120E]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {/* Call sheet masthead */}
        <header className="border-b-2 border-[#17120E] pb-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-block bg-[#A8201A] px-2.5 py-0.5 text-xs font-semibold text-[#E9DFC8]">
                Production Call Sheet · 24-Hour Schedule
              </p>
              <h2
                id="call-sheet-heading"
                className="script-library-heading mt-2 text-4xl leading-[1.02] text-[#17120E] sm:text-5xl"
              >
                The Six-Act Storyboard
              </h2>
              <p className="mt-2 max-w-[65ch] text-base leading-6 text-[#17120E]">
                Six acts across two days. Times, venues, meals, mentor rounds
                and submission cutoff details will be confirmed on the final
                sheet.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 border-2 border-[#17120E] bg-[#E9DFC8] px-4 py-3 text-sm">
              <div>
                <dt className="text-xs font-bold text-[#17120E]">Shoot days</dt>
                <dd className="font-semibold text-[#17120E]">28–29 January</dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#17120E]">Runtime</dt>
                <dd className="font-semibold text-[#17120E]">24 hours</dd>
              </div>
            </dl>
          </div>

          {/* Row-type legend (colour + text label) */}
          <div
            className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#17120E]/25 pt-4"
            aria-label="Call sheet entry types"
          >
            <span className="text-xs font-bold text-[#17120E]">Key:</span>
            {(['act', 'meal', 'mentor', 'deadline'] as RowKind[]).map((kind) => (
              <span
                key={kind}
                className={`inline-block px-2.5 py-1 text-xs font-bold ${ROW_META[kind].badgeClass}`}
              >
                {ROW_META[kind].label}
              </span>
            ))}
          </div>
        </header>

        {/* Day 1 */}
        <div className="mt-8">
          <DayTable
            id="call-sheet-day-1"
            heading="Day 1"
            dateLabel="28 January"
            rows={DAY_1_ROWS}
          />
        </div>

        {/* Midnight Interval Band */}
        <div
          role="separator"
          aria-label="Interval at midnight between Day 1 and Day 2"
          className="my-8 border-y-4 border-[#17120E] bg-[#A8201A] px-5 py-6 text-center text-[#E9DFC8]"
        >
          <p className="text-xs font-bold text-[#E9DFC8]">12:00 AM · Midnight</p>
          <p className="script-library-heading mt-1 text-4xl leading-none text-[#E9DFC8] sm:text-5xl">
            Interval
          </p>
          <p className="mt-2 text-sm font-medium text-[#E9DFC8]">
            End of Day 1 (28 January) · Day 2 (29 January) begins
          </p>
        </div>

        {/* Day 2 */}
        <div>
          <DayTable
            id="call-sheet-day-2"
            heading="Day 2"
            dateLabel="29 January"
            rows={DAY_2_ROWS}
          />
        </div>
      </div>
    </section>
  );
};
