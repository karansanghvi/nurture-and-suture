import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Reveal from '../../../../components/ui/Reveal';
import {
  PROGRAMS, getProgram, programsByCategory, type ProgramSlug,
} from '../../../../data/programs';
import { INITIAL_COUNT, parseFilter, type ProgramFilterValue, type ProgramsHistoryState } from './catalogueData';
import ProgramCard from './ProgramCard';
import ProgramDialog from './ProgramDialog';
import ProgramFilter from './ProgramFilter';
import styles from './ProgramCatalogue.module.css';

/*
 * Filter chips, the card grid, "Show all" and the details dialog.
 *
 * Everything lives in the URL, so a reload or a shared link shows the same view:
 *   ?category=<id>   one category (none or unknown = all)
 *   ?all=1           "All" expanded past the first 8
 *   ?program=<slug>  the dialog for that program (unknown slugs are removed)
 * Filter and "Show all" changes replace the history entry (they're views of this page);
 * opening a card pushes one, so Back closes the dialog.
 */
export default function ProgramCatalogue() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const historyState = (location.state ?? {}) as ProgramsHistoryState;

  const slugParam = params.get('program');
  const program = slugParam ? getProgram(slugParam) : undefined;
  const urlFilter = parseFilter(params.get('category'));

  // A program opened from a link (e.g. Home's community cards) needs its card on the
  // page behind the dialog, so focus can return to it: switch to its category if another
  // one is selected, and expand "All" if it's past the first 8. The effect below writes
  // this into the URL, so it stays after the dialog closes.
  const filter: ProgramFilterValue =
    program && urlFilter !== 'all' && urlFilter !== program.category ? program.category : urlFilter;
  const expanded =
    filter !== 'all' ||
    params.get('all') === '1' ||
    (program !== undefined && PROGRAMS.indexOf(program) >= INITIAL_COUNT);

  const matching = filter === 'all' ? PROGRAMS : programsByCategory(filter);
  const shown = expanded ? matching : matching.slice(0, INITIAL_COUNT);

  const gridRef = useRef<HTMLUListElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Card that opened the dialog (null when it was opened from a link), to refocus on close.
  const openerRef = useRef<ProgramSlug | null>(null);
  const wasOpenRef = useRef(false);
  // Set by "Show all"; once the new cards are rendered, focus moves to the first of them.
  const focusNewCardsRef = useRef(false);

  /** Replace the current URL's query (no new history entry, no scroll by Layout). */
  function replaceParams(next: URLSearchParams) {
    setParams(next, { replace: true, state: { ...historyState, keepScroll: true } });
  }

  // Bring the URL in line with what's shown: drop an unknown ?program=, and save the
  // category/expanded state chosen above for a program opened from a link.
  useEffect(() => {
    const next = new URLSearchParams(params);
    if (slugParam !== null && !program) next.delete('program');
    if (filter !== urlFilter) next.set('category', filter);
    if (filter === 'all' && expanded && params.get('all') !== '1') next.set('all', '1');
    if (next.toString() === params.toString()) return;
    // Same as replaceParams (kept inline so the effect lists everything it uses).
    setParams(next, { replace: true, state: { ...(location.state ?? {}), keepScroll: true } });
  }, [params, setParams, location.state, slugParam, program, filter, urlFilter, expanded]);

  // After the dialog closes (by any route: Close, Esc, backdrop, Back), put focus back on
  // the card that opened it, or on the grid heading if it was opened from a link.
  useEffect(() => {
    if (program) {
      wasOpenRef.current = true;
      return;
    }
    if (!wasOpenRef.current) return;
    wasOpenRef.current = false;
    const opener = openerRef.current;
    openerRef.current = null;
    const card = opener ? gridRef.current?.querySelector<HTMLElement>(`[data-program="${opener}"]`) : null;
    (card ?? headingRef.current)?.focus();
  }, [program]);

  // After "Show all", focus the first card that wasn't there before (card 9).
  useEffect(() => {
    if (!expanded || !focusNewCardsRef.current) return;
    focusNewCardsRef.current = false;
    gridRef.current?.querySelectorAll<HTMLElement>('[data-program]')[INITIAL_COUNT]?.focus();
  }, [expanded]);

  function chooseFilter(next: ProgramFilterValue) {
    // A new filter starts collapsed again (?all is dropped).
    replaceParams(new URLSearchParams(next === 'all' ? {} : { category: next }));
  }

  function showAll() {
    focusNewCardsRef.current = true;
    const next = new URLSearchParams(params);
    next.set('all', '1');
    replaceParams(next);
  }

  function openProgram(slug: ProgramSlug) {
    openerRef.current = slug;
    const next = new URLSearchParams(params);
    next.set('program', slug);
    // push (Back closes the dialog); programDialog tells closeProgram it can go Back.
    const state: ProgramsHistoryState = { keepScroll: true, programDialog: true };
    setParams(next, { state });
  }

  /** The dialog closed itself: take ?program= out of the URL. */
  function closeProgram() {
    if (historyState.programDialog) {
      // This entry was pushed by a card click: going Back removes it, so a later Back
      // leaves the page instead of reopening the dialog.
      navigate(-1);
    } else {
      // Opened from a link (no entry of ours to go back to): just drop the parameter.
      const next = new URLSearchParams(params);
      next.delete('program');
      replaceParams(next);
    }
  }

  return (
    <section aria-labelledby="programs-grid-title" className={`container ${styles.section}`}>
      {/* tabIndex -1: focus lands here when a dialog opened from a link is closed. */}
      <h2 id="programs-grid-title" ref={headingRef} tabIndex={-1} className="sr-only">
        All programs
      </h2>

      <div className={styles.bar}>
        <ProgramFilter value={filter} onChange={chooseFilter} />
        {/* Also the live region: announced on each change, not on first load. */}
        <p className={styles.count} aria-live="polite" aria-atomic="true">
          Showing {shown.length} of {matching.length}
          <span className="sr-only"> programs</span>
        </p>
      </div>

      {/* role="list": Safari drops list semantics when list-style is none. */}
      <ul ref={gridRef} role="list" className={styles.grid}>
        {shown.map(({ slug, title, category }, i) => (
          // Stagger by column (0–3 × 70ms), so no card waits more than 210ms.
          <Reveal as="li" key={slug} delay={(i % 4) * 70} className={styles.cell}>
            <ProgramCard slug={slug} title={title} category={category} onOpen={openProgram} />
          </Reveal>
        ))}
      </ul>

      {!expanded && (
        <div className={styles.more}>
          <button type="button" className={styles.showAll} onClick={showAll}>
            Show all {matching.length} programs <span aria-hidden="true">↓</span>
          </button>
        </div>
      )}

      <ProgramDialog program={program} onClosed={closeProgram} />
    </section>
  );
}
