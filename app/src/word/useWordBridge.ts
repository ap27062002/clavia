import { useEffect, useMemo, useState } from 'react';
import type { PlaybookBridge } from './bridge/types';
import { WORD_ACTIONS } from './bridge/wordActions';
import { isWordReady, waitForWord } from './bridge/wordTools';

const LATE_CHECK_MS = 5000;

/** The open Word document, once the add-in's tool bundle is here. Unavailable everywhere else. */
export function useWordBridge(): PlaybookBridge {
  const [available, setAvailable] = useState(isWordReady);

  useEffect(() => {
    let isMounted = true;
    let lateCheck = 0;
    void waitForWord().then((found) => {
      if (!isMounted) return;
      setAvailable(found);
      if (found) return;
      // a slow host can still publish the tools after the wait, so keep looking, less often
      lateCheck = window.setInterval(() => {
        if (!isWordReady()) return;
        window.clearInterval(lateCheck);
        setAvailable(true);
      }, LATE_CHECK_MS);
    });
    return () => {
      isMounted = false;
      window.clearInterval(lateCheck);
    };
  }, []);

  return useMemo(() => ({ available, ...WORD_ACTIONS }), [available]);
}
