import { Widget } from './widget'
import { FullscreenAnimation } from '../animations/animation'

export class FullscreenAnimationWidget extends Widget {
  private startedAt = Date.now()

  constructor(public animation: FullscreenAnimation) {
    super({ width: 64, height: 32 })
    this.updateIntervalMs = animation.frameIntervalMs
  }

  public restart(animation: FullscreenAnimation): void {
    this.animation = animation
    this.updateIntervalMs = animation.frameIntervalMs
    this.startedAt = Date.now()
  }

  public override draw(sync: boolean = true): void {
    if (!this.matrix) { return }
    const pixels = this.animation.frame(Math.max(0, Date.now() - this.startedAt))
    if (pixels.length !== 64 * 32 * 3) {
      throw new Error(`Invalid 64 × 32 RGB frame for ${this.animation.name}`)
    }
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 64; x++) {
        const i = (y * 64 + x) * 3
        const color = (pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2]
        this.matrix.fgColor(color).setPixel(this.origin.x + x, this.origin.y + y)
      }
    }
    if (sync) { this.matrix.sync() }
  }
}
