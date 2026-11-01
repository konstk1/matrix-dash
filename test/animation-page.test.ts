jest.mock('../src/matrix', () => ({ matrix: {
  fgColor: jest.fn().mockReturnThis(), setPixel: jest.fn().mockReturnThis(), sync: jest.fn(),
} }))
jest.mock('../src/log', () => ({ __esModule: true, default: { warn: jest.fn() } }))

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { runInNewContext } from 'node:vm'
import { matrix } from '../src/matrix'
import { AnimationPage } from '../src/pages/animations'
import { THANKSGIVING_COLLECTION } from '../src/animations/thanksgiving/collection'

beforeEach(() => { jest.useFakeTimers(); jest.clearAllMocks() })
afterEach(() => { jest.restoreAllMocks(); jest.useRealTimers() })

test('all four runtime animations match the approved full-screen previews', () => {
  const preview = runInNewContext(readFileSync(resolve(__dirname,
    '../previews/thanksgiving-fullscreen/scenes.js'), 'utf8') + '\nrenderScene') as
    (index: number, t: number) => Uint8ClampedArray
  expect(THANKSGIVING_COLLECTION.animations.map(scene => scene.name)).toEqual([
    'harvest-buddies', 'moonlight-parade', 'fresh-from-the-oven', 'give-thanks',
  ])
  THANKSGIVING_COLLECTION.animations.forEach((animation, index) => {
    for (const elapsed of [0, 60, 500, 1200, 5700, 9900]) {
      const pixels = animation.frame(elapsed)
      expect(pixels.length).toBe(6144)
      expect(Buffer.from(pixels)).toEqual(Buffer.from(preview(index, elapsed / 1000)))
    }
    expect([500, 1200, 5700].some(t =>
      !Buffer.from(animation.frame(0)).equals(Buffer.from(animation.frame(t))))).toBe(true)
  })
})

test('random visits can reach every scene and never repeat the previous one', () => {
  const random = jest.spyOn(Math, 'random')
  THANKSGIVING_COLLECTION.animations.forEach((animation, i) => {
    random.mockReturnValue((i + .5) / 4)
    const page = new AnimationPage(THANKSGIVING_COLLECTION)
    page.activate()
    expect(page.title).toBe(`thanksgiving:${animation.name}`)
    page.deactivate()
    for (const value of [0, .99, .5]) {
      const previous = page.title
      random.mockReturnValue(value)
      page.activate()
      expect(page.title).not.toBe(previous)
      page.deactivate()
    }
  })
})

test('full-panel playback stops on exit and restarts at frame zero on return', () => {
  jest.spyOn(Math, 'random').mockReturnValue(0)
  const page = new AnimationPage(THANKSGIVING_COLLECTION)
  page.activate()
  expect(jest.getTimerCount()).toBe(1)
  jest.clearAllMocks()
  jest.advanceTimersByTime(60)
  expect(matrix.setPixel).toHaveBeenCalledTimes(2048)
  expect(matrix.setPixel).toHaveBeenCalledWith(0, 0)
  expect(matrix.setPixel).toHaveBeenCalledWith(63, 31)
  expect(matrix.sync).toHaveBeenCalledTimes(1)
  page.deactivate()
  expect(jest.getTimerCount()).toBe(0)
  jest.clearAllMocks()
  jest.advanceTimersByTime(1000)
  expect(matrix.setPixel).not.toHaveBeenCalled()
  page.activate()
  expect(page.title).toBe('thanksgiving:moonlight-parade')
  const first = THANKSGIVING_COLLECTION.animations[1].frame(0)
  expect(matrix.fgColor).toHaveBeenNthCalledWith(1, (first[0] << 16) | (first[1] << 8) | first[2])
  page.deactivate()
})

test('empty collections fail clearly and a single-scene collection can repeat', () => {
  expect(() => new AnimationPage({ name: 'empty', animations: [] })).toThrow('at least one')
  const animation = THANKSGIVING_COLLECTION.animations[0]
  const page = new AnimationPage({ name: 'single', animations: [animation] })
  for (let i = 0; i < 2; i++) {
    page.activate()
    expect(page.title).toBe('single:harvest-buddies')
    page.deactivate()
  }
  expect(jest.getTimerCount()).toBe(0)
})
