export const CLOCK_SECONDS = 180;

/**
 * The practice clock. `banked` is running time from earlier stretches and
 * `runningSince` is null while paused. `countFrom` is the running time at the
 * last restart: the countdown starts there, but total time is never reset.
 */
export type Clock = {
  banked: number;
  runningSince: number | null;
  countFrom: number;
  hasPaused: boolean;
  undo: { countFrom: number; paused: boolean } | null;
};

export const startClock = (now: number): Clock => ({
  banked: 0,
  runningSince: now,
  countFrom: 0,
  hasPaused: false,
  undo: null,
});

const runningMs = (clock: Clock, now: number) =>
  clock.banked +
  (clock.runningSince === null ? 0 : Math.max(0, now - clock.runningSince));

/** Total seconds the clock ran, across restarts and without paused time. */
export const secondsOnClock = (clock: Clock, now: number) =>
  Math.floor(runningMs(clock, now) / 1000);

export const secondsLeft = (clock: Clock, now: number) =>
  Math.max(
    0,
    CLOCK_SECONDS - Math.floor((runningMs(clock, now) - clock.countFrom) / 1000),
  );

export const pauseClock = (clock: Clock, now: number): Clock => ({
  ...clock,
  banked: runningMs(clock, now),
  runningSince: null,
  hasPaused: true,
  undo: null,
});

export const resumeClock = (clock: Clock, now: number): Clock => ({
  ...clock,
  runningSince: clock.runningSince ?? now,
  undo: null,
});

export const restartClock = (clock: Clock, now: number): Clock => ({
  ...resumeClock(clock, now),
  countFrom: runningMs(clock, now),
  undo: { countFrom: clock.countFrom, paused: clock.runningSince === null },
});

export const undoRestart = (clock: Clock, now: number): Clock => {
  if (!clock.undo) return clock;
  const restored = { ...clock, countFrom: clock.undo.countFrom, undo: null };
  return clock.undo.paused ? pauseClock(restored, now) : restored;
};
