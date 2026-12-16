import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import observeEntrances from '../sections/observeEntrances'
import sectionRegistry from '../sections/registry'
import { getFixture, getSection } from './galleryData'

// Only the disposable gallery frame emulates the media feature. Reloading the
// frame resets both CSS and JS queries. Never force motion against OS settings.
if (location.pathname.startsWith('/gallery/frame/') && new URLSearchParams(location.search).has('reduce')) {
  const reduce = query => query
    .replaceAll(/\(prefers-reduced-motion:\s*reduce\)/g, '(min-width: 0px)')
    .replaceAll(/\(prefers-reduced-motion:\s*no-preference\)/g, '(min-width: 1000000px)')
  const original = window.matchMedia.bind(window)
  window.matchMedia = query => original(reduce(query))
  for (const sheet of document.styleSheets) {
    if (sheet.href && new URL(sheet.href).origin !== location.origin) continue
    for (const rule of sheet.cssRules) {
      if (rule.media?.mediaText.includes('prefers-reduced-motion')) {
        rule.media.mediaText = reduce(rule.media.mediaText)
      }
    }
  }
}

export default function SectionFrame() {
  const { sectionId, fixtureId } = useParams()
  const [params] = useSearchParams()
  const section = getSection(sectionId)
  const Section = sectionRegistry[sectionId]
  const example = params.has('example')
  const fixture = example
    ? section?.examples.find(f => f.id === fixtureId)
    : getFixture(sectionId, fixtureId)
  const [draft, setDraft] = useState(null)

  useEffect(() => {
    if (example && !params.has('reduce')) {
      return observeEntrances(document.getElementById('root'), true)
    }
  }, [example, params, fixture])

  // These reveals depend on crossing the reading line from below.
  useEffect(() => {
    if (!example || !params.has('replay') || !['statement-reveal', 'value-summary'].includes(sectionId)) return
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const root = document.getElementById('root')
    root.style.paddingTop = '60vh'
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: root.scrollHeight - window.innerHeight, behavior: 'smooth' })
    })
    return () => {
      cancelAnimationFrame(frame)
      root.style.removeProperty('padding-top')
    }
  }, [example, params, sectionId])

  useEffect(() => {
    if (!example || window.parent === window) return
    function receive(event) {
      if (event.origin === location.origin && event.source === window.parent && event.data?.type === 'gallery:props') {
        setDraft(event.data.props)
      }
    }
    function preventNavigation(event) {
      const link = event.target.closest('a')
      if (!link) return
      event.preventDefault()
      if (link.hash && link.closest('.help__stage')) {
        document.getElementById(link.hash.slice(1))?.scrollIntoView({ block: 'center' })
      }
    }
    window.addEventListener('message', receive)
    document.addEventListener('click', preventNavigation, true)
    window.parent.postMessage({ type: 'gallery:ready' }, location.origin)
    return () => {
      window.removeEventListener('message', receive)
      document.removeEventListener('click', preventNavigation, true)
    }
  }, [example])

  if (!fixture || !Section) return <p className="gallery-frame__message">Preview unavailable.</p>
  return <Section {...(draft ?? fixture.props)} />
}
