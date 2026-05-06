interface TimerProps {
  elapsed: number;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function Timer({ elapsed }: TimerProps) {
  return (
    <div className="timer" aria-label={`Time elapsed: ${formatTime(elapsed)}`}>
      {formatTime(elapsed)}
    </div>
  );
}
