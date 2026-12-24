import { useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { anchorTop, scrollToAnchor } from '../../../../components/layout/anchorScroll';
import { SERVICES, SERVICE_CATEGORIES, servicesByCategory } from '../../../../data/services';
import { type ServiceFilterValue } from './catalogueData';
import ServiceCategory from './ServiceCategory';
import ServiceFilter from './ServiceFilter';
import styles from './ServiceCatalogue.module.css';

/** ?filter=surgical | paediatric shows one category; no or an unknown value shows all. */
function parseFilter(value: string | null): ServiceFilterValue {
  return SERVICE_CATEGORIES.find((category) => category === value) ?? 'all';
}

/*
 * The filter bar plus the category sections it filters. The filter lives in the URL
 * (?filter=…), so it survives a reload and can be linked to (the Home bento does).
 * The wrapper is also where the sticky bar stops: it scrolls away with the last section.
 */
export default function ServiceCatalogue() {
  const [params, setParams] = useSearchParams();
  const filter = parseFilter(params.get('filter'));
  const catalogueRef = useRef<HTMLDivElement>(null);
  // Set by a filter click; read once the new sections are in the DOM (below).
  const scrollToListRef = useRef(false);

  const categories = filter === 'all' ? SERVICE_CATEGORIES : [filter];
  const message =
    filter === 'all'
      ? `Showing all ${SERVICES.length} services`
      : `Showing ${servicesByCategory(filter).length} ${filter} services`;

  function choose(next: ServiceFilterValue) {
    // replace, not push: a filter is a view of this page, not a new page, so Back
    // should leave the page rather than step through every filter clicked.
    // keepScroll: Layout would otherwise jump to the top when a #hash gets dropped.
    setParams(next === 'all' ? {} : { filter: next }, { replace: true, state: { keepScroll: true } });
    if (next !== filter) scrollToListRef.current = true;
  }

  // After a filter click, if the reader is already down in the list, bring its start
  // back under the header, so they see the first section of the new selection instead of
  // wherever the (now shorter or longer) page happens to be.
  // A layout effect, so it runs after React has swapped the sections: scrolling in the
  // click handler, before that, let the browser's scroll anchoring shift the position again.
  useLayoutEffect(() => {
    if (!scrollToListRef.current) return;
    scrollToListRef.current = false;
    const el = catalogueRef.current;
    if (el && window.scrollY > anchorTop(el) + 1) scrollToAnchor(el);
  }, [filter]);

  return (
    <div ref={catalogueRef} className={styles.catalogue}>
      <ServiceFilter value={filter} onChange={choose} />

      {/* Announces each change of filter to screen readers (not on first load). */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {message}
      </p>

      {categories.map((category) => (
        <ServiceCategory key={category} category={category} />
      ))}
    </div>
  );
}
