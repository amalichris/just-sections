const ordinary = '.benefits-default, .benefits-list, .benefits-carousel, .how-it-works-list, .story-default, .pricing-banner-default, .faq-default'

// The gallery simulates a below-fold section entering an isolated viewport.
export default function observeEntrances(root, preview = false) {
  if (!window.IntersectionObserver || !Element.prototype.animate) return
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  if (!motion.matches) return

  const active = new Map()
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      if (!motion.matches || target.matches(':focus-within, :target')) continue
      if (target.matches('.faq-default') &&
          window.matchMedia('(min-width: 1024px) and (min-height: 480px)').matches) continue
      const fade = target.animate({ opacity: [0.35, 1] }, { duration: 200, easing: 'ease-out' })
      const animations = [fade]
      if (window.matchMedia('(min-width: 1024px)').matches) {
        animations.push(target.animate({ translate: ['0 8px', '0 0'] }, {
          duration: 400, easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
        }))
      }
      active.set(target, animations)
      animations.at(-1).onfinish = () => active.delete(target)
    }
  })
  const candidates = root.querySelectorAll(preview
    ? `:scope > :is(${ordinary}, .footer-default)`
    : `:scope > main > :is(${ordinary}), :scope > .footer-default`)
  for (const section of candidates) {
    if (preview || section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section)
  }
  function stop() {
    observer.disconnect()
    active.forEach(animations => animations.forEach(animation => animation.cancel()))
    active.clear()
  }
  motion.addEventListener('change', stop)
  return () => {
    stop()
    motion.removeEventListener('change', stop)
  }
}
