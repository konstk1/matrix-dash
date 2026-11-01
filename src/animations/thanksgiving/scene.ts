export const WIDTH = 64
export const HEIGHT = 16

/** Option 1: three blinking turkeys and leaves, confined to a 64 × 16 buffer. */
export function thanksgivingFrame(t: number): Uint8ClampedArray {
  const rgb = new Uint8ClampedArray(WIDTH * HEIGHT * 3)
  function dot(x: number, y: number, color: number, gain: number = 1): void {
    x = Math.round(x)
    y = Math.round(y)
    if (x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT) { return }
    const i = (y * WIDTH + x) * 3
    rgb[i] = ((color >> 16) & 255) * gain
    rgb[i + 1] = ((color >> 8) & 255) * gain
    rgb[i + 2] = (color & 255) * gain
  }
  function rect(x: number, y: number, w: number, h: number, color: number, gain: number = 1): void {
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) { dot(x + dx, y + dy, color, gain) }
    }
  }
  function ellipse(cx: number, cy: number, rx: number, ry: number, color: number): void {
    for (let y = -Math.ceil(ry); y <= ry; y++) {
      for (let x = -Math.ceil(rx); x <= rx; x++) {
        if (x * x / (rx * rx) + y * y / (ry * ry) <= 1) { dot(cx + x, cy + y, color) }
      }
    }
  }
  function leaf(x: number, y: number, color: number): void {
    dot(x + 1, y, color, .8)
    rect(x, y + 1, 3, 1, color, .8)
    dot(x + 1, y + 2, color, .8)
    dot(x + 2, y + 3, 0x836030, .6)
  }
  function turkey(x: number, phase: number): void {
    const sway = Math.sin(t * .9 + phase) > .7 ? 1 : 0
    const feathers = [0xc26a29, 0xe2a847, 0x94472b, 0xe2a847, 0xc26a29]
    for (let y = 0; y <= 8; y++) {
      for (let dx = 0; dx < 15; dx++) {
        const nx = (dx - 7) / 7
        const ny = (y - 6) / 6
        if (nx * nx + ny * ny > 1.02) { continue }
        const angle = Math.atan2(dx - 7, 8 - y)
        const band = Math.floor((angle + 1.6) * 3.4)
        const color = nx * nx + ny * ny > .72 ? 0xdfaa63 : feathers[((band % 5) + 5) % 5]
        dot(x + dx + sway, y + 1, color, .72)
      }
    }
    ellipse(x + 7, 10, 4, 3, 0x744426)
    ellipse(x + 7, 10, 2, 2, 0xa16b35)
    rect(x + 5, 4, 5, 4, 0x9d7347)
    rect(x + 6, 3, 3, 1, 0xad8754)
    const blink = (t + phase) % 6 > 5.8
    dot(x + 6, 5, blink ? 0x744426 : 0x15120d)
    dot(x + 8, 5, blink ? 0x744426 : 0x15120d)
    dot(x + 7, 6, 0xffc14c)
    dot(x + 8, 7, 0xd74b2e)
    dot(x + 8, 8, 0xb73c24)
    dot(x + 5, 14, 0xc69746)
    dot(x + 9, 14, 0xc69746)
  }
  for (let x = 0; x < WIDTH; x++) { dot(x, 15, 0x6e4b26, .25) }
  turkey(2, 0)
  turkey(25, 2)
  turkey(47, 4)
  leaf(20, 11, 0xbb7429)
  leaf(42, 12, 0xa34c29)
  return rgb
}
