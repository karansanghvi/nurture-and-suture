import { useEffect, useRef, type MouseEvent } from 'react';
import { getProgramCategory, type PROGRAMS } from '../../../../data/programs';
import { PROGRAM_PHOTOS, PROGRAM_PHOTO_SIZE } from '../../../../data/programPhotos';
import { useScrollLock } from '../../../../hooks/useScrollLock';
import tone from '../../programTone.module.css';
import styles from './ProgramDialog.module.css';

interface ProgramDialogProps {
  /** The program to show; undefined = closed. Comes from ?program= in the URL. */
  program: (typeof PROGRAMS)[number] | undefined;
  /** Called after the dialog closed itself (Close button, Esc or a backdrop click),
      so the page can take ?program= out of the URL. */
  onClosed: () => void;
}

/*
 * Program details in a native <dialog>, opened with showModal(): the browser makes the
 * rest of the page inert, keeps Tab inside and closes on Esc. The URL is the source of
 * truth: this component opens/closes the dialog to match `program`, and reports closes
 * that came from the dialog itself through onClosed.
 */
export default function ProgramDialog({ program, onClosed }: ProgramDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = program !== undefined;

  useScrollLock(isOpen);

  // Match the dialog to the URL (a card click, a direct link, Back or Forward).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // The 'close' event fires after every close. When the URL still names a program,
  // the dialog closed itself, so the page should drop ?program=. (When the URL changed
  // first, e.g. Back, there's nothing to do.) Read from window.location so a close that
  // follows a URL change in the same moment never sees an out-of-date value.
  function handleClose() {
    if (new URLSearchParams(window.location.search).has('program')) onClosed();
  }

  // A click on the ::backdrop is reported on the <dialog> itself. The content fills the
  // dialog box, so a click on the dialog element outside its box is a backdrop click.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= box.left && event.clientX <= box.right &&
      event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) dialog.close();
  }

  const category = program ? getProgramCategory(program.category) : undefined;
  const photo = program ? PROGRAM_PHOTOS[program.slug] : undefined;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="program-dialog-title"
      aria-describedby="program-dialog-text"
      onClose={handleClose}
      onClick={handleClick}
    >
      {program && category && (
        <>
          <div className={`tone-${category.tone} ${tone[category.tone]} ${styles.media}`}>
            {/* The photo stands on its own here, so it gets the manifest's alt text. */}
            {photo ? (
              <img
                className={styles.photo}
                src={photo.src}
                alt={photo.alt}
                width={PROGRAM_PHOTO_SIZE.width}
                height={PROGRAM_PHOTO_SIZE.height}
              />
            ) : (
              <category.Icon size={48} />
            )}
          </div>

          <div className={styles.body}>
            <span className={`tone-${category.tone} ${tone[category.tone]} ${styles.pill}`}>
              {category.label}
            </span>
            <h2 id="program-dialog-title" className={`h ${styles.title}`}>
              {program.title}
            </h2>
            <p id="program-dialog-text" className={styles.text}>
              {program.description}
            </p>
            {/* method="dialog": submitting closes the dialog natively (fires 'close'). */}
            <form method="dialog" className={styles.actions}>
              <button type="submit" className={styles.close}>
                Close
              </button>
            </form>
          </div>
        </>
      )}
    </dialog>
  );
}
