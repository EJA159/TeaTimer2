import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, CheckCircle2 } from "lucide-react";

interface SteepTimerProps {
  initialSeconds: number;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function SteepTimer({ initialSeconds }: SteepTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    stop();
    setIsRunning(false);
    setIsDone(false);
    setSecondsLeft(initialSeconds);
  }, [stop, initialSeconds]);

  useEffect(() => {
    reset();
  }, [initialSeconds]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            stop();
            setIsRunning(false);
            setIsDone(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      stop();
    }
    return stop;
  }, [isRunning, stop]);

  const progress = initialSeconds > 0 ? (initialSeconds - secondsLeft) / initialSeconds : 0;
  const circumference = 2 * Math.PI * 44;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-primary/10"
          />
          <circle
            cx="50" cy="50" r="44"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            className="text-primary transition-all duration-1000 ease-linear"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {isDone ? (
              <motion.div
                key="done"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="flex flex-col items-center gap-1"
              >
                <CheckCircle2 className="w-8 h-8 text-primary" />
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">Done!</span>
              </motion.div>
            ) : (
              <motion.span
                key="countdown"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-3xl font-semibold tabular-nums text-foreground"
              >
                {formatTime(secondsLeft)}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={reset}
          className="p-2.5 rounded-full border border-border bg-card hover:bg-muted text-muted-foreground transition-colors"
          aria-label="Reset timer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={() => { setIsDone(false); setIsRunning((r) => !r); }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm shadow-sm hover:opacity-90 transition-opacity"
          aria-label={isRunning ? "Pause timer" : "Start timer"}
        >
          {isRunning ? (
            <><Pause className="w-4 h-4" /> Pause</>
          ) : (
            <><Play className="w-4 h-4" /> {isDone ? "Restart" : secondsLeft < initialSeconds ? "Resume" : "Start"}</>
          )}
        </button>
      </div>
    </div>
  );
}
