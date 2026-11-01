/** RGB888 frames for a 64 × 32 panel; elapsed time is in milliseconds. */
export type FullscreenAnimation = {
  name: string
  frameIntervalMs: number
  frame: (elapsedMs: number) => Uint8Array | Uint8ClampedArray
}

export type AnimationCollection = {
  name: string
  animations: readonly FullscreenAnimation[]
}
