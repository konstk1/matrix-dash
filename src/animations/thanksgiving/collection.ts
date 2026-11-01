import { AnimationCollection } from '../animation'
import { renderScene } from './fullscreen-scenes'

export const THANKSGIVING_COLLECTION: AnimationCollection = {
  name: 'thanksgiving',
  animations: ['harvest-buddies', 'moonlight-parade', 'fresh-from-the-oven', 'give-thanks']
    .map((name, index) => ({
      name,
      frameIntervalMs: 60,
      frame: elapsedMs => renderScene(index, elapsedMs / 1000),
    })),
}
