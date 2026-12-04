import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { VisibleVideo } from "@/components/visible-video";

let notify: ((entries: IntersectionObserverEntry[]) => void) | undefined;
let reduced = false;
const play = vi.fn(() => Promise.resolve());
const pause = vi.fn();

beforeEach(() => {
  reduced = false;
  notify = undefined;
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
  vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
  vi.spyOn(window, "matchMedia").mockImplementation((query) => ({ matches: reduced, media: query, onchange: null, addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => true }));
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: (entries: IntersectionObserverEntry[]) => void) { notify = callback; }
    observe() {}
    disconnect() {}
  });
});

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); play.mockClear(); pause.mockClear(); });

function visibility(visible: boolean) {
  const callback = notify;
  if (!callback) throw new Error("Video visibility observer was not registered");
  act(() => callback([{ isIntersecting: visible } as IntersectionObserverEntry]));
}

describe("Service film playback", () => {
  it("plays when visible", () => {
    render(<VisibleVideo src="/interface.mp4" poster="/poster.webp" alt="Interface" />);
    expect(play).not.toHaveBeenCalled();
    visibility(true);
    expect(play).toHaveBeenCalled();
  });
  it("pauses outside the viewport", () => {
    render(<VisibleVideo src="/interface.mp4" poster="/poster.webp" alt="Interface" />);
    visibility(true);
    visibility(false);
    expect(pause).toHaveBeenCalled();
  });
  it("does not autoplay with reduced motion", () => {
    reduced = true;
    render(<VisibleVideo src="/interface.mp4" poster="/poster.webp" alt="Interface" />);
    visibility(true);
    expect(play).not.toHaveBeenCalled();
  });
});