import { useEffect, useId, useRef, useState } from 'react'
import { ArrowDown, Pause, Play } from 'lucide-react'
import requireProps from '../requireProps'
import './HeroSplit.css'

function validLine(line) {
  return line?.id && line.label && Array.isArray(line.screens) && line.screens.length &&
    line.screens.every((screen) => screen?.id && screen.media?.src)
}

export default function HeroSplit(props) {
  const { wordmark, accent, painting, description, lines } = props
  if (requireProps('HeroSplit', {
    wordmark, accent, painting: painting?.src, description,
    lines: Array.isArray(lines) && lines.every(validLine) ? lines : null,
  })) return null

  return <Story {...props} key={JSON.stringify(lines.map(line => line.screens.map(s => s.id)))} />
}

function Story({ id, wordmark, accent, painting, description, lines, note, action, onPastHero }) {
  const titleId = useId()
  const section = useRef(null)
  const screens = lines.flatMap(line => line.screens.map(screen => ({ ...screen, line: line.id })))
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [inView, setInView] = useState(true)
  const [choosing, setChoosing] = useState(false)
  const [reduced, setReduced] = useState(false)
  const resting = index === screens.length
  const current = screens[resting ? index - 1 : index]
  const playing = inView && !choosing && !paused && !hovering && !reduced && screens.length > 1

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    let visible = true
    const sync = () => setInView(visible && !document.hidden)
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer?.observe(section.current)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setIndex(resting ? 0 : index + 1), resting ? 2200 : 4200)
    return () => clearTimeout(timer)
  }, [index, playing, resting])

  useEffect(() => {
    if (!onPastHero) return
    const update = () => {
      const rect = section.current.getBoundingClientRect()
      onPastHero(-rect.top > rect.height * 0.55)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [onPastHero])

  function word(line) {
    const active = !resting && current.line === line.id
    const select = () => setIndex(screens.findIndex(screen => screen.line === line.id))
    return (
      <button key={line.id} type="button" aria-pressed={active}
        className={`split-hero__line split-hero__word${active || resting || reduced ? '' : ' split-hero__line--dim'}`}
        onClick={select}
        onFocus={event => setChoosing(event.currentTarget.matches(':focus-visible'))}
        onBlur={() => setChoosing(false)}
        onPointerEnter={event => {
          if (event.pointerType !== 'mouse') return
          setHovering(true)
          if (!active) select()
        }}
        onPointerLeave={() => setHovering(false)}
      >{line.label}</button>
    )
  }

  return (
    <section ref={section} id={id} className="split-hero" aria-labelledby={titleId}>
      <div className="split-hero__paper">
        <span className="split-hero__wordmark">{wordmark}</span>
        <h1 id={titleId} className="split-hero__title">
          {lines.slice(0, -1).map(word)}
          <span className="split-hero__row">
            {word(lines.at(-1))}{' '}
            <span className="split-hero__accent">{accent}</span>
          </span>
        </h1>
        {note || action ? (
          <div className="split-hero__aside">
            {note && <p className="split-hero__note">{note}</p>}
            {action && (
              <a className="split-hero__action" href={action.href} target={action.target}>
                {action.label}<ArrowDown size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        ) : null}
      </div>
      <div className="split-hero__visual" role="img" aria-label={description}>
        <img className="split-hero__painting" {...painting} alt="" fetchPriority="high" />
        <div className={`split-hero__device split-hero__device--${current.shape === 'wide' ? 'wide' : 'portrait'}`}>
          <div className="split-hero__screen">
            {screens.map(screen => (
              <img key={screen.id} {...screen.media} alt="" decoding="async"
                className={screen === current ? 'is-on' : undefined} />
            ))}
            {playing && !resting && current.tap && (
              <span key={current.id} className="split-hero__tap"
                style={{ left: current.tap[0] + '%', top: current.tap[1] + '%' }} />
            )}
          </div>
        </div>
        <div className="split-hero__fade" />
      </div>
      {screens.length > 1 && !reduced && (
        <button type="button" className="split-hero__pause" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play the screens' : 'Pause the screens'}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </section>
  )
}
