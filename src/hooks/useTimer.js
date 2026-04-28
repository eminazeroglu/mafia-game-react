import { useState, useEffect, useRef } from 'react';

export function useTimer(initialSeconds = 60, onComplete) {
  const [seconds, setSeconds]   = useState(initialSeconds);
  const [running, setRunning]   = useState(false);
  const intervalRef             = useRef(null);

  useEffect(() => {
    if (!running) return;

    intervalRef.current = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          onComplete?.();
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running, onComplete]);

  function start()  { setRunning(true); }
  function pause()  { setRunning(false); }
  function reset()  { setRunning(false); setSeconds(initialSeconds); }

  return { seconds, running, start, pause, reset };
}

export default useTimer;
