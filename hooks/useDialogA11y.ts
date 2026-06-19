import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

// Anything the platform considers tabbable. Excludes [disabled] controls and
// programmatic-only focus targets (tabindex="-1").
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * The accessibility plumbing every modal dialog needs and none of ours had:
 *  - remembers the element that was focused before the dialog opened,
 *  - moves focus into the dialog container on open (so a screen reader announces
 *    its name/description before the user starts tabbing),
 *  - traps Tab / Shift+Tab inside the dialog,
 *  - closes on Escape,
 *  - restores focus to the trigger when the dialog unmounts.
 *
 * Attach the returned ref to the dialog container (the element carrying
 * role="dialog" + aria-modal="true"). `onClose` should perform the dialog's
 * *safe* dismissal — e.g. cancel without consent — since Escape and the backdrop
 * are escape hatches, not confirmations.
 */
export function useDialogA11y<T extends HTMLElement>(onClose: () => void): RefObject<T> {
  const dialogRef = useRef<T>(null);
  // Keep the latest onClose without re-running the effect (and so re-stealing focus).
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const trigger = document.activeElement as HTMLElement | null;

    // Recompute on every Tab so controls that become enabled mid-dialog
    // (e.g. a Continue button gated on checkboxes) join the trap.
    const focusable = (): HTMLElement[] =>
      (Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR)) as HTMLElement[]).filter(
        (el) => el.getClientRects().length > 0 && el.getAttribute('aria-hidden') !== 'true'
      );

    // Move focus into the dialog itself; aria-labelledby/aria-describedby on the
    // container then give the user the consent context up front. preventScroll
    // stops the page/card behind from jumping when the container takes focus.
    dialog.tabIndex = -1;
    dialog.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        // Escape fully owns the keystroke for this dialog.
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const items = focusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        // Wrap to the end when stepping back off the first control (or off the container).
        if (active === first || active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        // Wrap to the start when stepping forward off the last control.
        event.preventDefault();
        first.focus();
      }
    };

    dialog.addEventListener('keydown', handleKeyDown);
    return () => {
      dialog.removeEventListener('keydown', handleKeyDown);
      // Return focus to whatever opened the dialog, if it's still on the page.
      // Skip document.body (a fallback activeElement) so we never dump focus to the
      // top of the page instead of the real trigger.
      if (
        trigger &&
        trigger !== document.body &&
        typeof trigger.focus === 'function' &&
        document.contains(trigger)
      ) {
        trigger.focus();
      }
    };
  }, []);

  return dialogRef;
}
