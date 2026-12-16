const ordinary = '.benefits-list, .benefits-carousel, .how-it-works-list, .faq-default'

// The gallery simulates a below-fold section entering an isolated viewport.
export default function observeEntrances(root, preview = false) {
  if (!window.IntersectionObserver || !Element.prototype.animate) return
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  if (!motion.matches) return

  const active = new Set()
  const spring = 'cubic-bezier(0.32, 0.72, 0, 1)'
  function play(target, frames, duration, delay = 0, easing = spring) {
    const animation = target.animate(frames, { duration, delay, easing, fill: 'backwards' })
    active.add(animation)
    animation.onfinish = () => active.delete(animation)
  }
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      if (!motion.matches || target.matches(':focus-within, :target')) continue
      if (target.matches('.faq-default') &&
          window.matchMedia('(min-width: 1024px) and (min-height: 480px)').matches) continue
      const desktop = window.matchMedia('(min-width: 1024px)').matches
      if (target.matches('.pricing-banner-default, .pricing-banner-default__content')) {
        play(target, { backgroundColor: ['var(--just-color-charcoal-warm)', 'var(--just-color-dark-surface)'] }, desktop ? 520 : 320)
      } else if (target.matches('img')) {
        const card = target.closest('.benefits-default__card')
        const index = card ? Array.from(card.parentElement.children).indexOf(card) : 0
        play(target, {
          opacity: [.5, 1],
          transform: [desktop ? 'scale(1.055)' : 'scale(1.025)', 'scale(1)'],
        }, desktop ? 560 : 320, desktop ? Math.min(index, 3) * 70 : 0)
      } else {
        play(target, { opacity: [.35, 1] }, 200, 0, 'ease-out')
        if (desktop) play(target, { translate: ['0 8px', '0 0'] }, 400)
      }
    }
  })
  const candidates = root.querySelectorAll(preview
    ? `:scope > :is(${ordinary}, .footer-default)`
    : `:scope > main > :is(${ordinary}), :scope > .footer-default`)
  for (const section of candidates) {
    if (preview || section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section)
  }
  const details = root.querySelectorAll(
    '.benefits-default__media img, .story-default__photo img, .pricing-banner-default:not(.pricing-banner-default--card), .pricing-banner-default--card .pricing-banner-default__content',
  )
  for (const detail of details) {
    if (preview || detail.getBoundingClientRect().top >= window.innerHeight) observer.observe(detail)
  }
  function stop() {
    observer.disconnect()
    active.forEach(animation => animation.cancel())
    active.clear()
  }
  motion.addEventListener('change', stop)
  return () => {
    stop()
    motion.removeEventListener('change', stop)
  }
}
