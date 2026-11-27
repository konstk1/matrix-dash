
import 'dotenv/config'
import { matrix } from './matrix'
import { Page } from './pages/page'
import { createAircraftPage } from './pages/aircraft'
import { createMedsPage } from './pages/meds'
import { createCountdownPage } from './pages/countdown'
import { createFireworksPage } from './pages/fireworks'
import { AnimationPage } from './pages/animations'
import { THANKSGIVING_COLLECTION } from './animations/thanksgiving/collection'
import { PageCarousel } from './page-carousel'
import { BabyTracker } from './services/babytracker'
import log from './log'

const BH1750 = require('bh1750-sensor')

const options = { readMode: BH1750.ONETIME_H_RESOLUTION_MODE }
const bh1750 = new BH1750(options)
const bt = new BabyTracker()

function autoDimmer(page: Page) {
  if (!matrix) {
    return
  }

  const currentBrightness = matrix.brightness()
  let newBrightness = currentBrightness

  let level = bh1750.readData()
  if (level < 5) {
    newBrightness = 20
  } else if (level < 10) {
    newBrightness = 35
  } else {
    newBrightness = 50
  }

  if (newBrightness !== currentBrightness) {
    matrix.brightness(newBrightness)
    page.draw()
  }

  // console.log('Light level:', level.toFixed(2));
}

process.on('SIGINT', () => {
  log.warn('SIGINT, exiting...')
  process.exit(0)
})

async function main() {
  await bt.login()
  try {
    log.verbose('Matrix dash starting...')

    matrix && matrix.brightness(50)

    // @ts-ignore
    let page1: Page

    const showMeds = false
    const testPage: string | false = false //'countdown' // set to page name or false to run normally

    if (testPage) {
      let page: Page
      switch (testPage) {
        case 'meds':
          page = await createMedsPage(bt)
          break
        case 'fireworks':
          page = createFireworksPage()
          break
        case 'countdown':
          page = createCountdownPage(' HALLOWEEN!!', new Date('2026-10-31T07:00:00-04:00'))
          break
        case 'animations':
        case 'thanksgiving':
          page = new AnimationPage(THANKSGIVING_COLLECTION)
          break
        default:
          page = await createAircraftPage()
      }
      page.activate()
      setInterval(() => autoDimmer(page), 1000 * 5)
      return
    }

    if (showMeds) {
      page1 = await createMedsPage(bt)
    } else {
      page1 = await createAircraftPage()
    }

    // @ts-ignore
    const countdownPage = createCountdownPage(' HALLOWEEN!', new Date('2026-10-31T07:00:00-04:00'))
    // @ts-ignore
    const fireworksPage = createFireworksPage()
    // @ts-ignore
    const animationPage = new AnimationPage(THANKSGIVING_COLLECTION)

    const carousel = new PageCarousel([
      { page: page1, durationSec: 0 },
      // { page: animationPage, durationSec: 20 },
      // { page: countdownPage, durationSec: 10 },
    ])
    carousel.start()

    setInterval(() => autoDimmer(carousel.currentPage()), 1000 * 2)
  } catch (error) {
    console.error(error)
  }
}

main()
