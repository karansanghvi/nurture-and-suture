import { PROGRAM_CATEGORIES, PROGRAMS, categoryCounts, type ProgramCategory } from '../../../../data/programs';

/** How many cards "All" shows before "Show all" is pressed (two rows of four at 1440). */
export const INITIAL_COUNT = 8;

/** Value of the category filter: one category, or every program. */
export type ProgramFilterValue = ProgramCategory | 'all';

/** The chips, in order: "All", then each category, each with its count. */
export const FILTERS: ReadonlyArray<{ value: ProgramFilterValue; label: string; count: number }> = [
  { value: 'all', label: 'All', count: PROGRAMS.length },
  ...PROGRAM_CATEGORIES.map((c) => ({ value: c.id, label: c.label, count: categoryCounts[c.id] })),
];

/** ?category=<id> shows one category; none or an unknown value shows all. */
export function parseFilter(value: string | null): ProgramFilterValue {
  return PROGRAM_CATEGORIES.find((c) => c.id === value)?.id ?? 'all';
}

/** History state for navigations the page makes itself.
    keepScroll: Layout leaves the scroll where it is (see Layout.tsx).
    programDialog: this history entry was pushed by opening a card, so closing goes Back. */
export interface ProgramsHistoryState {
  keepScroll?: boolean;
  programDialog?: boolean;
}
