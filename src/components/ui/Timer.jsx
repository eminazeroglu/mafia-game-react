import { useEffect } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTimer } from '../../hooks/useTimer';

function Timer({ initialSeconds = 60, onComplete, isHost = false, autoStart = false }) {
  const { seconds, running, start, pause, reset } = useTimer(initialSeconds, onComplete);

  useEffect(() => {
    if (autoStart) start();
  }, [autoStart]);

  const pct        = seconds / initialSeconds;
  const radius     = 36;
  const circ       = 2 * Math.PI * radius;
  const dashOffset = circ * (1 - pct);
  const isLow      = seconds <= 10;

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r={radius} fill="none" stroke="#2E2E44" strokeWidth="6" />
          <circle
            cx="40" cy="40" r={radius}
            fill="none"
            stroke={isLow ? '#DC143C' : '#4CAF50'}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
            className="transition-all duration-1000"
          />
        </svg>
        <div className={`absolute inset-0 flex items-center justify-center font-mono text-lg font-bold ${isLow ? 'text-red-400 animate-pulse' : 'text-white'}`}>
          {mm}:{ss}
        </div>
      </div>

      {isHost && (
        <button
          onClick={running ? pause : start}
          className="p-2 rounded-full border border-noir-500 text-gray-400 hover:text-white hover:border-noir-400 transition-all"
        >
          {running ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </div>
  );
}

export default Timer;
