import { Page } from './page'
import { AnimationCollection, FullscreenAnimation } from '../animations/animation'
import { FullscreenAnimationWidget } from '../widgets/fullscreen-animation-widget'

/** Choose a random scene on each carousel visit, avoiding consecutive repeats. */
export class AnimationPage extends Page {
  private previous?: FullscreenAnimation
  private readonly animationWidget: FullscreenAnimationWidget

  constructor(private readonly collection: AnimationCollection) {
    super(collection.name)
    if (collection.animations.length === 0) {
      throw new Error('An animation collection must contain at least one scene')
    }
    this.animationWidget = new FullscreenAnimationWidget(collection.animations[0])
    this.addWidget(this.animationWidget, { x: 0, y: 0 })
  }

  public override activate(): void {
    const alternatives = this.collection.animations.filter(scene => scene !== this.previous)
    const choices = alternatives.length ? alternatives : this.collection.animations
    const animation = choices[Math.floor(Math.random() * choices.length)]
    this.previous = animation
    this.title = `${this.collection.name}:${animation.name}`
    this.animationWidget.restart(animation)
    super.activate()
  }
}
