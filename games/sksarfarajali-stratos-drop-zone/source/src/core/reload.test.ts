import { describe, expect, it } from 'vitest';
import { tickReload } from './rules';

describe('reloading', () => {
  it('ends at exactly zero, so the gun can fire, reload and be swapped again', () => {
    let left = 1.2, done = false, frames = 0;
    while (!done && frames++ < 500) ({ left, done } = tickReload(left, 1 / 60 + 0.0003));
    expect(done).toBe(true); expect(left).toBe(0); expect(!left).toBe(true);
  });
  it('keeps counting down until then', () => { expect(tickReload(1, 0.25)).toEqual({ left: 0.75, done: false }); });
  it('can be broken off by firing a shell-by-shell gun, without loading another shell', () => { expect(tickReload(0.6, 0.016, true)).toEqual({ left: 0, done: false }); });
});
