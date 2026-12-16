import { useEffect, useId, useRef, useState } from 'react'
import requireProps from '../requireProps'
import './HowWeCanHelp.css'

const text = value => typeof value === 'string' && value.trim()
function valid(items, check) {
  return Array.isArray(items) && items.every(item => text(item?.id) && check(item)) &&
    new Set(items.map(item => item.id)).size === items.length
}

export default function HowWeCanHelp({ id, title, eyebrow, chapters }) {
  const uid = useId()
  const list = useRef(null)
  const [active, setActive] = useState(0)
  const ready = text(title) && chapters?.length >= 2 && valid(chapters, item =>
    text(item.title) && text(item.description) && text(item.media?.src) &&
    typeof item.media.alt === 'string' && (!item.tags || valid(item.tags, tag => text(tag.label))))

  useEffect(() => {
    const rail = list.current
    if (!rail) return
    const desktop = matchMedia('(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)')
    function update() {
      if (!desktop.matches) {
        const range = rail.scrollWidth - rail.clientWidth
        const progress = range ? Math.min(1, Math.abs(rail.scrollLeft) / range) : 0
        rail.parentElement.style.setProperty('--help-progress', (1 + progress * (chapters.length - 1)) / chapters.length)
        return
      }
      const line = window.innerHeight / 2
      const current = Array.from(rail.children).findIndex(item => item.getBoundingClientRect().bottom > line)
      setActive(current < 0 ? chapters.length - 1 : current)
    }
    const observer = new ResizeObserver(update)
    observer.observe(rail)
    desktop.addEventListener('change', update)
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, { passive: true })
    rail.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      observer.disconnect()
      desktop.removeEventListener('change', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update)
      rail.removeEventListener('scroll', update)
    }
  }, [chapters, ready])

  if (requireProps('HowWeCanHelp', { 'title and complete chapters': ready || undefined })) return null
  const heading = uid + '-title'
  const target = key => uid + '-' + encodeURIComponent(key) + '-chapter'
  const selected = Math.min(active, chapters.length - 1)
  return (
    <section className="help" id={id} aria-labelledby={heading}>
      {eyebrow && <p className="help__eyebrow">{eyebrow}</p>}
      <h2 id={heading}>{title}</h2>
      <div className="help__body">
        <div className="help__stage">
          <div className="help__art" aria-hidden="true">
            {chapters.map(({ id, media }, i) => (
              <img key={id} src={media.src} alt="" data-active={i === selected} loading="lazy" />
            ))}
          </div>
          <nav aria-labelledby={heading}>
            {chapters.map(({ id, title }, i) => (
              <a href={'#' + target(id)} key={id} aria-label={title} aria-current={i === selected ? 'step' : undefined}>
                {String(i + 1).padStart(2, '0')}
              </a>
            ))}
          </nav>
        </div>
        <ol className="help__list" ref={list} aria-labelledby={heading} tabIndex={0}>
          {chapters.map(({ id, title, description, media, tags }, i) => (
            <li key={id} id={target(id)} tabIndex={-1}>
              <img src={media.src} alt={media.alt} loading="lazy" />
              <div>
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                {tags?.length > 0 && <ul>{tags.map(tag => <li key={tag.id}>{tag.label}</li>)}</ul>}
              </div>
            </li>
          ))}
        </ol>
        <div className="help__progress" aria-hidden="true" />
      </div>
    </section>
  )
}
