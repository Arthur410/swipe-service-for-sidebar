import assert from "node:assert/strict";
import test from "node:test";
import Swipeable, { sidebarOffset } from "../src/services/swipeDetect.mjs";

const touch = (clientX, clientY, identifier = 1) => ({ clientX, clientY, identifier });

test("tracks horizontal swipes from coordinate zero, including a reversal", () => {
  const swipe = new Swipeable();
  swipe.start(touch(0, 0));
  assert.equal(swipe.move(touch(30, 3)), 30);
  assert.equal(swipe.move(touch(0, 3)), 0);
  assert.equal(swipe.end(touch(12, 3)), 12);
  assert.equal(swipe.move(touch(25, 3)), null);
});

test("ignores taps, vertical scrolling and a different touch identifier", () => {
  const swipe = new Swipeable();
  swipe.start(touch(0, 0));
  assert.equal(swipe.move(touch(4, 1)), null);
  assert.equal(swipe.end(touch(4, 1)), null);
  swipe.start(touch(0, 0));
  assert.equal(swipe.move(touch(50, 0, 2)), null);
  assert.equal(swipe.end(touch(50, 0, 2)), null);
  assert.equal(swipe.move(touch(4, 30)), null);
  assert.equal(swipe.move(touch(50, 30)), null);
});

test("clears cancelled gestures and bounds travel in both directions", () => {
  const swipe = new Swipeable();
  swipe.start(touch(100, 0));
  assert.equal(swipe.move(touch(20, 0)), -80);
  swipe.cancel();
  assert.equal(swipe.end(touch(10, 0)), null);
  assert.equal(sidebarOffset(true, -120, 100), -100);
  assert.equal(sidebarOffset(false, 120, 100), 100);
  assert.equal(sidebarOffset(true, 120, 100), 0);
  assert.equal(sidebarOffset(false, -120, 100), 0);
});
