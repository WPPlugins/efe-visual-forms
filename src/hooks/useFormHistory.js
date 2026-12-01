import { useRef, useState, useEffect, useCallback } from 'react';

const MAX_HISTORY = 40;
const DEBOUNCE_MS = 350;

// Snapshots are deep copies: the store replaces objects immutably, but a stored live reference could still be
// mutated by a buggy updater and silently rewrite history.
const cloneSnapshot = (state) => {
  if (!state) return state;
  try {
    return structuredClone(state);
  } catch (e) {
    return JSON.parse(JSON.stringify(state));
  }
};

export function useFormHistory({ onRestore, enabled = true } = {}) {
  // Keyboard shortcuts must apply the snapshot, not just move the history pointer.
  const onRestoreRef = useRef(onRestore);
  onRestoreRef.current = onRestore;
  // Undo/redo only apply while editing (the reference builder blocks them in preview).
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  const historyRef = useRef({ past: [], present: null, future: [] });
  const debounceTimerRef = useRef(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const updateFlags = useCallback(() => {
    setCanUndo(historyRef.current.past.length > 0);
    setCanRedo(historyRef.current.future.length > 0);
  }, []);

  const pushState = useCallback((rawState, isStructural = false) => {
    const currentState = historyRef.current.present;
    const state = cloneSnapshot(rawState);

    // Ignore if identical to present
    if (currentState && JSON.stringify(currentState) === JSON.stringify(state)) {
      return;
    }

    const push = () => {
      const { past, present } = historyRef.current;
      if (present) {
        past.push(present);
        if (past.length > MAX_HISTORY) {
          past.shift(); // Remove oldest
        }
      }
      historyRef.current = {
        past,
        present: state,
        future: [] // Clear future on new push
      };
      updateFlags();
    };

    if (isStructural) {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      push();
    } else {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        push();
        debounceTimerRef.current = null;
      }, DEBOUNCE_MS);
    }
  }, [updateFlags]);

  /** Start a fresh history from `state` (a form was loaded or created). */
  const reset = useCallback((state = null) => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    historyRef.current = { past: [], present: cloneSnapshot(state), future: [] };
    updateFlags();
  }, [updateFlags]);

  const undo = useCallback(() => {
    if (!enabledRef.current) return null;
    const { past, present, future } = historyRef.current;
    if (past.length === 0) return null;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    const previous = past.pop();
    if (present) {
      future.push(present);
    }

    historyRef.current = {
      past,
      present: previous,
      future
    };
    updateFlags();

    return cloneSnapshot(previous);
  }, [updateFlags]);

  const redo = useCallback(() => {
    if (!enabledRef.current) return null;
    const { past, present, future } = historyRef.current;
    if (future.length === 0) return null;

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    const next = future.pop();
    if (present) {
      past.push(present);
    }

    historyRef.current = {
      past,
      present: next,
      future
    };
    updateFlags();

    return cloneSnapshot(next);
  }, [updateFlags]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in an input
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable
      ) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && enabledRef.current) {
        // With Shift held e.key is 'Z', so compare case-insensitively; Ctrl+Y is the Windows redo.
        const key = (e.key || '').toLowerCase();
        let snapshot = null;
        if (key === 'z') {
          e.preventDefault();
          snapshot = e.shiftKey ? redo() : undo();
        } else if (key === 'y' && e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          snapshot = redo();
        }
        if (snapshot && onRestoreRef.current) {
          onRestoreRef.current(snapshot);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  return { canUndo, canRedo, undo, redo, pushState, reset };
}
