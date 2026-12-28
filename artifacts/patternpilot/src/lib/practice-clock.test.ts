import assert from "node:assert/strict";
import { test } from "node:test";
import {
  pauseClock,
  restartClock,
  resumeClock,
  secondsLeft,
  secondsOnClock,
  startClock,
  undoRestart,
} from "./practice-clock";

test("counts down from 3:00 and stops at zero while total time runs on", () => {
  const clock = startClock(1_000);
  assert.equal(secondsLeft(clock, 1_000), 180);
  assert.equal(secondsLeft(clock, 11_000), 170);
  assert.equal(secondsLeft(clock, 201_000), 0);
  assert.equal(secondsOnClock(clock, 201_000), 200);
});

test("paused time counts for neither the countdown nor the total", () => {
  const paused = pauseClock(startClock(0), 10_000);
  assert.equal(secondsLeft(paused, 500_000), 170);
  assert.equal(paused.hasPaused, true);
  const resumed = resumeClock(paused, 500_000);
  assert.equal(secondsLeft(resumed, 505_000), 165);
  assert.equal(secondsOnClock(resumed, 505_000), 15);
});

test("restart returns to 3:00, starts a paused clock and keeps total time", () => {
  const restarted = restartClock(pauseClock(startClock(0), 60_000), 90_000);
  assert.equal(secondsLeft(restarted, 90_000), 180);
  assert.equal(secondsLeft(restarted, 100_000), 170);
  assert.equal(secondsOnClock(restarted, 100_000), 70);
});

test("undo brings the old countdown back, still paused if it was paused", () => {
  const running = undoRestart(restartClock(startClock(0), 60_000), 62_000);
  assert.equal(secondsLeft(running, 62_000), 118);
  assert.notEqual(running.runningSince, null);
  assert.equal(running.undo, null);
  const paused = undoRestart(
    restartClock(pauseClock(startClock(0), 60_000), 90_000),
    92_000,
  );
  assert.equal(paused.runningSince, null);
  assert.equal(secondsLeft(paused, 200_000), 118);
});
