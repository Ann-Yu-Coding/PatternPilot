import { Pause, Play, RotateCcw } from "lucide-react";
import { timeLabel } from "../lib/learner-review";

export function PracticeTimer({
  left,
  paused,
  disabled,
  onToggle,
  onRestart,
}: {
  left: number;
  paused: boolean;
  disabled: boolean;
  onToggle: () => void;
  onRestart: () => void;
}) {
  return (
    <div className="learner-timer" role="group" aria-label="Clock">
      <strong
        role="timer"
        className={paused ? "is-paused" : ""}
        aria-label={`${timeLabel(left)} remaining`}
      >
        {timeLabel(left)}
      </strong>
      <button
        type="button"
        className="learner-icon-button"
        aria-label={paused ? "Resume the clock" : "Pause the clock"}
        disabled={disabled || left === 0}
        onClick={onToggle}
      >
        {paused ? (
          <Play size={20} aria-hidden="true" />
        ) : (
          <Pause size={20} aria-hidden="true" />
        )}
      </button>
      <button
        type="button"
        className="learner-icon-button"
        aria-label="Restart the clock"
        disabled={disabled}
        onClick={onRestart}
      >
        <RotateCcw size={20} aria-hidden="true" />
      </button>
    </div>
  );
}

/** One line under the clock. Its actions never change the typed answers. */
export function ClockNote({
  left,
  paused,
  canUndo,
  disabled,
  onResume,
  onUndo,
}: {
  left: number;
  paused: boolean;
  canUndo: boolean;
  disabled: boolean;
  onResume: () => void;
  onUndo: () => void;
}) {
  const note = canUndo
    ? { text: "Clock restarted. Answers kept.", action: "Undo", run: onUndo }
    : left === 0
      ? { text: "Time’s up. Finish at your own pace, or restart the clock." }
      : paused
        ? { text: "Clock paused. Keep working.", action: "Resume", run: onResume }
        : null;
  return (
    <div role="status">
      {note && (
        <p className="learner-clock-note">
          <span>{note.text}</span>
          {note.action && (
            <button type="button" disabled={disabled} onClick={note.run}>
              {note.action}
            </button>
          )}
        </p>
      )}
    </div>
  );
}
