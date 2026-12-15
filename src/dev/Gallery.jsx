import { useState, useRef, useEffect } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { VIEWPORTS, getFixture, getSection, sections } from './galleryData'
import './gallery.css'

function Thumbnail({ section }) {
  const box = useRef(null)
  const fixture = getFixture(section.id, 'default')
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      entry.target.style.setProperty('--preview-scale', entry.contentRect.width / 1024)
    })
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={box} className="gallery__thumbnail" inert>
      {fixture && (
        <iframe title={section.id} loading="lazy" tabIndex={-1}
          src={`/gallery/frame/${section.id}/${fixture.id}`} />
      )}
    </span>
  )
}

export function GalleryIndex() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const visible = sections.filter(({ id, fixtures }) =>
    [id.replaceAll('-', ' '), id, ...fixtures.map(item => item.label)]
      .some(text => text.toLowerCase().includes(query.trim().toLowerCase())),
  )
  const missingFixtures = sections.filter(section => !section.fixtures.length)

  return (
    <div className="gallery">
      <header className="gallery__masthead">
        <nav className="gallery__demos" aria-label="Full page previews">
          <strong>Just Sections</strong>
          <Link to="/">JustEjari ↗</Link>
          <Link to="/demo/justconvert">JustConvert ↗</Link>
        </nav>
        <h1 className="gallery__title">Section library</h1>
        <div className="gallery__filter">
          <input type="search" aria-label="Filter sections and fixtures"
            placeholder="Search sections and fixtures" value={query}
            onChange={event => setParams(event.target.value ? { q: event.target.value } : {}, { replace: true })} />
          <span role="status">{visible.length} of {sections.length} sections</span>
        </div>
      </header>

      {missingFixtures.length > 0 && (
        <p className="gallery__warning">
          {missingFixtures.length} registered{' '}
          {missingFixtures.length === 1 ? 'section has' : 'sections have'} no{' '}
          <code>fixtures.js</code>: {missingFixtures.map((section) => section.id).join(', ')}
        </p>
      )}

      <ul className="gallery__list">
        {visible.map(section => (
          <li key={section.id}>
            <Link className="gallery__item" to={`/gallery/${section.id}${query ? '?' + params : ''}`}>
              <Thumbnail section={section} />
              <span className="gallery__caption">
                {section.id}
                <span className="gallery__item-meta">{section.fixtures.length} fixtures</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * One section, previewed in an iframe at a selectable width.
 */
export function GallerySection() {
  const { sectionId } = useParams()
  const section = getSection(sectionId)
  const [params, setParams] = useSearchParams()
  const fixtureId = params.get('fixture')
  const width = VIEWPORTS.find(view => view.width === Number(params.get('width')))?.width ?? 1024
  function select(key, value) {
    setMeasured(null)
    setParams(previous => {
      previous.set(key, value)
      return previous
    }, { replace: true })
  }
  const [measured, setMeasured] = useState(null)

  // Read the iframe's real viewport width rather than trusting the width we
  // asked for. A border, a classic scrollbar, or page zoom can all shave pixels
  // off, and a preview that is 2px narrow silently renders the breakpoint below
  // the one you selected.
  function measureFrame(event) {
    try {
      setMeasured(event.currentTarget.contentWindow?.innerWidth ?? null)
    } catch {
      setMeasured(null)
    }
  }

  if (!section) {
    return (
      <div className="gallery">
        <p className="gallery__warning">
          No section registered for “{sectionId}”. <Link to="/gallery">Back to the index.</Link>
        </p>
      </div>
    )
  }

  const fixture = getFixture(sectionId, fixtureId)
  const activeFixtureId = fixture?.id ?? null

  return (
    <div className="gallery">
      <header className="gallery__masthead">
        <Link className="gallery__back" to={{ pathname: '/gallery', search: params.has('q') ? '?' + new URLSearchParams({ q: params.get('q') }) : '' }}>
          ← All sections
        </Link>
        <h1 className="gallery__title">{section.id}</h1>
      </header>

      {section.fixtures.length === 0 ? (
        <p className="gallery__warning">
          This section has no <code>fixtures.js</code>. Add one to its dossier so it can be built
          and reviewed without a full page config.
        </p>
      ) : (
        <>
          <div className="gallery__controls">
            <div className="gallery__control-group" role="group" aria-label="Fixture">
              {section.fixtures.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  className="gallery__chip"
                  aria-pressed={entry.id === activeFixtureId}
                  onClick={() => activeFixtureId !== entry.id && select('fixture', entry.id)}
                >
                  {entry.label}
                </button>
              ))}
            </div>

            <div className="gallery__control-group" role="group" aria-label="Viewport width">
              {VIEWPORTS.map((viewport) => (
                <button
                  key={viewport.width}
                  type="button"
                  className="gallery__chip"
                  aria-pressed={viewport.width === width}
                  onClick={() => width !== viewport.width && select('width', viewport.width)}
                  title={viewport.note}
                >
                  {viewport.label}
                </button>
              ))}
            </div>

            <span
              className={`gallery__measure${measured !== null && measured !== width ? ' gallery__measure--mismatch' : ''}`}
            >
              {measured === null ? '—' : `actual ${measured}px`}
            </span>
          </div>

          {fixture?.note && <p className="gallery__note">{fixture.note}</p>}

          {fixture?.expectsNothing && (
            <p className="gallery__expectation">
              Expected: renders nothing, and reports the omission in the browser console.
            </p>
          )}

          <details className="gallery__config">
            <summary>View configuration</summary>
            <pre>{JSON.stringify({ type: sectionId, props: fixture.props }, (_, value) =>
              typeof value === 'string' && value.startsWith('data:') ? '[fixture image]' : value, 2)}</pre>
          </details>
          <div className="gallery__stage">
            <iframe
              key={`${sectionId}-${activeFixtureId}-${width}`}
              className="gallery__viewport"
              style={{ width: `${width}px` }}
              title={`${sectionId} — ${fixture?.label ?? ''} at ${width}px`}
              src={`/gallery/frame/${sectionId}/${activeFixtureId}`}
              onLoad={measureFrame}
            />
          </div>
        </>
      )}
    </div>
  )
}
