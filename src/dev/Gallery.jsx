import { useEffect, useRef } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowUpRight, BadgeDollarSign, BookOpen, Boxes, ChevronRight, CircleHelp, Columns2,
  FlaskConical, GalleryHorizontal, LayoutGrid, List, ListOrdered, Menu, PanelBottom,
  PanelsTopLeft, Search, Shapes, X,
} from 'lucide-react'
import { getSection, sections } from './galleryData'
import Workshop from './Workshop'
import './gallery.css'

const categories = {
  'All sections': LayoutGrid,
  Heroes: PanelsTopLeft,
  Features: Shapes,
  'How it works': ListOrdered,
  'Story & proof': BookOpen,
  'Pricing & CTAs': BadgeDollarSign,
  FAQs: CircleHelp,
  Navigation: Menu,
  Footers: PanelBottom,
  'Utilities & legal': Boxes,
}

function Thumbnail({ section, qa }) {
  const box = useRef(null)
  const compact = ['header-default', 'footer-default'].includes(section.id)
  const fixtures = qa ? section.fixtures : section.examples
  const fixture = fixtures.find(f => f.id === 'default') ?? fixtures[0]
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      entry.target.style.setProperty('--preview-scale', entry.contentRect.width / 1024)
    })
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={compact ? 'thumb compact' : 'thumb'} ref={box} inert aria-hidden="true">
      {fixture && (
        <iframe title={section.title} loading="lazy" tabIndex={-1}
          src={`/gallery/frame/${section.id}/${fixture.id}?${qa ? '' : 'example&'}reduce`} />
      )}
    </div>
  )
}

export function GalleryIndex() {
  const [params, setParams] = useSearchParams()
  const search = useRef(null)
  const qa = params.has('qa')
  const query = params.get('q') ?? ''
  const list = params.get('view') === 'list'
  const group = Object.hasOwn(categories, params.get('category')) ? params.get('category') : 'All sections'
  const samples = section => qa ? section.fixtures : section.examples
  const matches = sections.filter(section =>
    [section.title, section.id, section.category, ...samples(section).map(f => f.label)]
      .some(text => text.toLowerCase().includes(query.trim().toLowerCase())),
  )
  const visible = matches.filter(section => group === 'All sections' || section.category === group)

  const total = visible.reduce((n, s) => n + samples(s).length, 0)
  const sampleCount = n => `${n || 'No'} ${qa ? 'fixture' : 'example'}${n === 1 ? '' : 's'}`

  function update(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  useEffect(() => {
    function focusSearch(event) {
      if (event.key === '/' && !event.metaKey && !event.ctrlKey && event.target !== search.current) {
        event.preventDefault()
        search.current.focus()
      }
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  return (
    <div className="library catalogue">
      <aside className="rail">
        <Link className="identity" to="/gallery">
          <span><GalleryHorizontal size={20} /></span> Just Sections
        </Link>
        <nav aria-label="Gallery modes" className="modes">
          <Link to="/gallery" aria-current={!qa ? 'page' : undefined}><Columns2 /> Portfolio</Link>
          <Link to="/gallery?qa=1" aria-current={qa ? 'page' : undefined}><FlaskConical /> QA fixtures</Link>
        </nav>
        <nav aria-label="Demo pages" className="groups demos">
          <p>Demo pages</p>
          <Link to="/demo/justejari"><PanelsTopLeft />JustEjari<ArrowUpRight /></Link>
          <Link to="/demo/justconvert"><Columns2 />JustConvert<ArrowUpRight /></Link>
          <Link to="/demo/404"><CircleHelp />404<ArrowUpRight /></Link>
        </nav>
        <nav aria-label="Categories" className="groups">
          <p>Categories</p>
          {Object.entries(categories).map(([name, Icon]) => (
            <button key={name} aria-pressed={name === group}
              onClick={() => update('category', name === 'All sections' ? null : name)}>
              <Icon />{name}
              <span>{name === 'All sections' ? matches.length : matches.filter(s => s.category === name).length}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="collection">
        <header className="collection-head">
          <div>
            <p className="crumb">{qa ? 'Quality assurance' : 'Portfolio'} <ChevronRight /> {group}</p>
            <h1>{qa && group === 'All sections' ? 'QA fixtures' : group}</h1>
          </div>
          <div className="tools">
            <label className="searchbox">
              <Search />
              <input ref={search} type="search" aria-label="Search sections" placeholder="Search sections"
                value={query} onChange={event => update('q', event.target.value)}
                onKeyDown={event => { if (event.key === 'Escape') update('q', '') }} />
              {!query && <kbd>/</kbd>}
            </label>
            <div className="switch">
              <button aria-pressed={!list} aria-label="Grid view" onClick={() => update('view', null)}><LayoutGrid /></button>
              <button aria-pressed={list} aria-label="List view" onClick={() => update('view', 'list')}><List /></button>
            </div>
          </div>
        </header>
        <div className="summary" role="status">
          {visible.length} {visible.length === 1 ? 'section' : 'sections'} · {sampleCount(total)}
          {query && <button onClick={() => update('q', '')}><X /> Clear search</button>}
        </div>
        {!visible.length && <p className="no-results">No matching sections. <Link to={qa ? '/gallery?qa=1' : '/gallery'}>Clear filters</Link></p>}
        <ul className={list ? 'cards rows' : 'cards'}>
          {visible.map(section => {
            const count = samples(section).length
            const match = samples(section).find(f => f.label.toLowerCase().includes(query.trim().toLowerCase()))
            const target = new URLSearchParams(params)
            if (query.trim() && match && !section.title.toLowerCase().includes(query.trim().toLowerCase())) {
              target.set('fixture', match.id)
            }
            return (
              <li key={section.id}>
                <Link className="sample" to={{ pathname: '/gallery/' + section.id, search: target.toString() }}>
                  <Thumbnail section={section} qa={qa} />
                  <div className="caption">
                    <div>
                      <h2>{section.title}</h2>
                      <small>{qa ? section.id : section.category} · {sampleCount(count)}</small>
                    </div>
                    <ArrowUpRight />
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </main>
    </div>
  )
}

export function GallerySection() {
  const { sectionId } = useParams()
  const section = getSection(sectionId)
  if (!section?.fixtures.length) {
    return <p className="no-results">No previews available. <Link to="/gallery">All sections</Link></p>
  }
  return <Workshop key={sectionId} section={section} />
}
