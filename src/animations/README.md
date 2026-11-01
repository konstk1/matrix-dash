# Full-screen animation collections

`AnimationPage` (`src/pages/animations.ts`) accepts an `AnimationCollection`: a name and an array of scenes. Each scene provides a name, frame interval, and a function returning a 64 × 32 RGB888 frame for elapsed milliseconds. This supports both procedural artwork and pre-rendered assets.

On each carousel activation the page chooses a random scene, excludes the previous scene when alternatives exist, and starts playback at frame zero. Its widget paints the full panel and stops updating when the page is inactive. Single-scene collections work; empty collections are rejected.

The current collection is `THANKSGIVING_COLLECTION`, configured in `src/index.ts`. It contains Harvest buddies, Moonlight parade, Fresh from the oven, and Give thanks. The main display remains visible for 120 seconds, followed by a 10-second animation. The lower-strip turkey widget and the upper clock/weather layout are independent of this full-screen page.

Halloween assets remain available as `HALLOWEEN_COLLECTION`. The old Halloween page is a thin preset of the same generic page, with no separate playback code. To change seasons, pass another collection to `AnimationPage` in `src/index.ts`.

Thanksgiving frames are original procedural pixel art ported from `previews/thanksgiving-fullscreen/scenes.js`; no new runtime dependencies or image decoders are needed. Tests compare all four implementations to their approved previews.
