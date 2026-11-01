import { AnimationPage } from '../../pages/animations'
import { HALLOWEEN_COLLECTION } from './animation'

/** Optional Halloween preset for the shared full-screen animation page. */
export class HalloweenPage extends AnimationPage {
  constructor() { super(HALLOWEEN_COLLECTION) }
}

export function createHalloweenPage(): AnimationPage {
  return new HalloweenPage()
}
