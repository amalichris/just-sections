import { useEffect, useId, useRef } from 'react'
import PaintedBanner from '../painted-banner/PaintedBanner'
import requireProps from '../requireProps'
import './HeroDefault.css'

const PARALLAX_QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'
const BACKDROP_RATE = 0.1
const BACKDROP_OFFSET_MAX = 80
const DEVICE_RATE = 0.06
const DEVICE_OFFSET_MAX = 56

/**
 * @import { Cta, Media } from '../types'
 *
 * @param {object} props
 * @param {string} props.title Required hero headline.
 * @param {string} [props.subtitle] Supporting copy below the headline.
 * @param {Cta} [props.cta] Optional primary action below the copy.
 * @param {Media} [props.background] Full-bleed artwork beneath the warm glass
 *   overlay. Omitted, the hero keeps its parchment backdrop.
 * @param {Media} [props.media] Product image following the copy in normal flow.
 * @param {'default' | 'optical-cover' | 'editorial'} [props.layout] Optional optical cover or painted, title-only editorial composition.
 * @param {'glass' | 'painted'} [props.backdrop='glass'] `painted` shows a painting
 *   without blur under a light parchment veil, fading into the page at the bottom,
 *   with shallow scroll depth and no pinned cover (web §9 "Painted imagery").
 * @param {string} [props.id] Section id, defaults to `top`.
 */
export default function HeroDefault({ title, subtitle, cta, background, media, layout = 'default', backdrop = 'glass', id = 'top' }) {
  const painted = backdrop === 'painted'
  const heroRef = useRef(null)
  const instanceId = useId().replaceAll(':', '')
  const titleId = `${id}-${instanceId}-title`

  useEffect(() => {
    const hero = heroRef.current
    if (!hero || layout === 'optical-cover' || layout === 'editorial' || painted) return undefined

    const parallaxQuery = window.matchMedia(PARALLAX_QUERY)
    let frameId = null

    function clearOffsets() {
      hero.style.removeProperty('--hero-backdrop-offset')
      hero.style.removeProperty('--hero-device-offset')
      delete hero.dataset.parallax
    }

    function updateOffsets() {
      frameId = null

      if (!parallaxQuery.matches) {
        clearOffsets()
        return
      }

      const heroBounds = hero.getBoundingClientRect()
      const passedDistance = Math.min(Math.max(-heroBounds.top, 0), heroBounds.height)
      const backdropOffset = Math.min(
        Math.round(passedDistance * BACKDROP_RATE * 100) / 100,
        BACKDROP_OFFSET_MAX,
      )
      const deviceOffset = Math.min(
        Math.round(passedDistance * DEVICE_RATE * 100) / 100,
        DEVICE_OFFSET_MAX,
      )

      hero.style.setProperty('--hero-backdrop-offset', `${backdropOffset}px`)
      hero.style.setProperty('--hero-device-offset', `${-deviceOffset}px`)
      if (!hero.dataset.parallax) hero.dataset.parallax = 'active'
    }

    function scheduleUpdate() {
      if (frameId === null) frameId = window.requestAnimationFrame(updateOffsets)
    }

    updateOffsets()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    parallaxQuery.addEventListener('change', scheduleUpdate)

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      parallaxQuery.removeEventListener('change', scheduleUpdate)
      clearOffsets()
    }
  }, [layout, painted])

  if (requireProps('HeroDefault', { title })) return null

  if (layout === 'editorial') {
    return (
      <section id={id} className="hero-default-editorial" aria-labelledby={titleId}>
        {background ? <PaintedBanner media={background} /> : null}
        <div className="hero-default-editorial__heading">
          <h1 id={titleId}>{title}</h1>
        </div>
      </section>
    )
  }

  return (
    <section ref={heroRef} id={id} className={`hero-default${layout === 'optical-cover' ? ' hero-default--optical-cover' : ''}${painted ? ' hero-default--painted' : ''}`} aria-labelledby={titleId}>
      <div className="hero-default__backdrop" aria-hidden="true">
        {background ? (
          <img
            src={background.src}
            srcSet={background.srcSet}
            sizes={background.sizes}
            alt={background.alt}
            width={background.width}
            height={background.height}
          />
        ) : null}
        <div className="hero-default__glass" />
      </div>

      <div className="hero-default__content">
        <h1 id={titleId}>
          {painted && typeof title === 'string' ? title.split('\n').map((line, index) => (
            <span key={index} style={{ '--hero-line': Math.min(index, 3) }}>{index > 0 ? ' ' : null}{line}</span>
          )) : title}
        </h1>
        {subtitle ? <p>{subtitle}</p> : null}
        {cta ? (
          <a
            className={`hero-default__cta${cta.badge ? ' hero-default__cta--badge' : ''}`}
            href={cta.href}
            target={cta.target}
            rel={cta.target === '_blank' ? 'noreferrer noopener' : undefined}
          >
            {cta.badge ? (
              <img
                src={cta.badge.src}
                alt={cta.badge.alt}
                width={cta.badge.width}
                height={cta.badge.height}
              />
            ) : (
              cta.label
            )}
          </a>
        ) : null}
        {media ? (
          <img
            className="hero-default__device"
            src={media.src}
            srcSet={media.srcSet}
            sizes={media.sizes}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        ) : null}
      </div>
    </section>
  )
}
