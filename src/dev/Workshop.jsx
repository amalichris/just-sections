import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft, ChevronLeft, ChevronRight, Columns2, Copy, Maximize, Minimize,
  Monitor, Play, RotateCcw, Smartphone, Tablet,
} from 'lucide-react'
import Editor from './Fields'
import { sections, VIEWPORTS } from './galleryData'

function Preview({ section, example, width, fit, reduce, qa, replay, draft }) {
  const box = useRef(null)
  const frame = useRef(null)
  const [available, setAvailable] = useState({ width, height: Infinity })
  const [measured, setMeasured] = useState(null)
  const height = width < 768 ? 844 : 760
  const scale = fit ? Math.min(1, available.width / width, available.height / height) : 1
  const source = `/gallery/frame/${section.id}/${example.id}?${qa ? '' : 'example&'}${reduce ? 'reduce' : replay ? 'replay' : ''}`

  useEffect(() => {
    const element = box.current
    function measure() {
      const room = window.innerHeight - element.getBoundingClientRect().top - 60
      setAvailable({ width: element.clientWidth, height: window.innerWidth > 950 ? Math.max(420, room) : Infinity })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    if (qa) return
    const target = frame.current.contentWindow
    const send = () => target.postMessage({ type: 'gallery:props', props: draft }, location.origin)
    function ready(event) {
      if (event.source === target && event.origin === location.origin && event.data?.type === 'gallery:ready') send()
    }
    send()
    window.addEventListener('message', ready)
    return () => window.removeEventListener('message', ready)
  }, [draft, qa])

  return (
    <div className="preview" ref={box}>
      <div className="readout">
        <strong>{example.label}</strong>
        <span className={measured && measured !== width ? 'mismatch' : ''}>
          {measured ? `Actual ${measured}px` : 'Measuring…'} · {Math.round(scale * 100)}%
        </span>
      </div>
      <div className="canvas">
        <div className="paper" style={{ width: width * scale, height: height * scale }}>
          <iframe ref={frame} src={source} title={`${section.title} — ${example.label} at ${width}px`}
            style={{ width, height, transform: `scale(${scale})` }}
            onLoad={event => setMeasured(event.currentTarget.contentWindow.innerWidth)} />
        </div>
      </div>
    </div>
  )
}

function Options({ choices }) {
  return choices.map(item => (
    <option value={item.id} key={item.id}>{item.expectsNothing ? 'Invalid · ' : ''}{item.label}</option>
  ))
}

// Vite image paths only exist in the harness. Resolve the local files when
// copying so a pasted page entry also works in a different checkout.
async function portableEntry(json) {
  const sources = new Set()
  const entry = JSON.parse(json, (key, value) => {
    if (key === 'src' && value.startsWith('/')) sources.add(value)
    return value
  })
  const images = new Map()
  await Promise.all([...sources].map(async src => {
    const response = await fetch(src, { mode: 'same-origin' })
    const blob = await response.blob()
    if (!response.ok || !blob.type.startsWith('image/')) throw new Error('Image unavailable')
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
    images.set(src, data)
  }))
  return JSON.stringify(entry, (key, value) => key === 'src' ? images.get(value) ?? value : value, 2)
}

function CopyConfig({ json, showCode }) {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 2400)
    return () => clearTimeout(timer)
  }, [status])
  async function copy() {
    try {
      if (window.ClipboardItem && navigator.clipboard?.write) {
        const data = portableEntry(json).then(text => new Blob([text], { type: 'text/plain' }))
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': data })])
      } else {
        await navigator.clipboard.writeText(await portableEntry(json))
      }
      setStatus('Copied')
    } catch {
      showCode()
      setStatus('Copy JSON manually')
    }
  }
  return <button className="primary" onClick={copy} aria-live="polite"><Copy />{status || 'Copy config'}</button>
}

export default function Workshop({ section }) {
  const [params, setParams] = useSearchParams()
  const requested = params.get('fixture')
  const qa = params.has('qa')
  const choices = qa ? section.fixtures : section.examples
  const example = choices.find(f => f.id === requested) ?? choices.find(f => f.id === 'default') ?? choices[0]
  const alternatives = choices.filter(f => f.id !== example.id)
  const compare = alternatives.find(f => f.id === params.get('compare'))
  const [initialWidth] = useState(() => VIEWPORTS.filter(v => v.width <= Math.min(1024, window.innerWidth)).at(-1)?.width ?? 375)
  const width = VIEWPORTS.find(v => v.width === Number(params.get('width')))?.width ?? initialWidth
  const fit = params.get('size') !== 'actual'
  const reduce = params.has('reduce')
  const [replay, setReplay] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [drafts, setDrafts] = useState({})
  const [code, setCode] = useState(false)
  const props = qa ? example.props : drafts[example.id] ?? example.props
  const slot = section.id === 'header-default' ? 'header' : section.id === 'footer-default' ? 'footer' : undefined
  const json = JSON.stringify({ type: section.id, slot, props }, null, 2)
  const back = new URLSearchParams()
  for (const key of ['category', 'q', 'view']) if (params.has(key)) back.set(key, params.get(key))
  if (qa) back.set('qa', '1')

  function update(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key === 'fixture' && value === compare?.id) next.set('compare', example.id)
    if (key === 'qa') {
      next.delete('fixture')
      next.delete('compare')
    }
    setParams(next, { replace: true })
  }

  useEffect(() => {
    function keyboard(event) {
      if (event.key === 'Escape') setExpanded(false)
      if (event.target !== document.body || event.metaKey || event.altKey || event.ctrlKey) return
      if (event.key === 'r') setReplay(n => n + 1)
      if (event.key === 'f') setExpanded(value => !value)
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [])

  const position = sections.indexOf(section)
  const sibling = offset => sections[(position + offset + sections.length) % sections.length]
  const stage = { section, width, fit, reduce, qa, replay }

  return (
    <main className={`library workshop${expanded ? ' expanded' : ''}`}>
      <header className="work-head">
        <Link to={{ pathname: '/gallery', search: back.toString() }}><ArrowLeft /> Library</Link>
        <h1>{section.title}</h1>
        {[-1, 1].map(offset => (
          <Link className="arrow" key={offset} aria-label={offset < 0 ? 'Previous section' : 'Next section'}
            title={sibling(offset).title} to={`/gallery/${sibling(offset).id}${qa ? '?qa=1' : ''}`}>
            {offset < 0 ? <ChevronLeft /> : <ChevronRight />}
          </Link>
        ))}
        <button className="mode-link" onClick={() => update('qa', qa ? null : '1')}>{qa ? 'Portfolio' : 'QA fixtures'}</button>
        {!qa && <CopyConfig json={json} showCode={() => setCode(true)} />}
      </header>

      <div className="bench">
        <section className="workspace" aria-label="Section preview">
          <div className="bar">
            <div className="switch" role="group" aria-label="Viewport">
              {VIEWPORTS.map(v => (
                <button key={v.width} aria-pressed={width === v.width} title={v.note}
                  onClick={() => update('width', v.width)}>
                  {v.width === 375 && <Smartphone />}{v.width === 768 && <Tablet />}{v.width === 1024 && <Monitor />}
                  {v.width}
                </button>
              ))}
            </div>
            <select aria-label="Preview size" value={fit ? 'fit' : 'actual'} onChange={event => update('size', event.target.value)}>
              <option value="fit">Fit</option><option value="actual">Actual size</option>
            </select>
            <button title="Replay (R)" aria-label="Replay" onClick={() => setReplay(n => n + 1)}><Play /></button>
            {choices.length > 1 && (
              <button aria-pressed={!!compare} title="Compare examples"
                onClick={() => update('compare', compare ? null : alternatives[0].id)}>
                <Columns2 /> Compare
              </button>
            )}
            <button title="Full screen (F)" aria-label={expanded ? 'Exit full screen' : 'Full screen'}
              onClick={() => setExpanded(!expanded)}>{expanded ? <Minimize /> : <Maximize />}</button>
          </div>
          <div className="bar settings">
            {choices.length > 1 && <select aria-label={qa ? 'Fixture' : 'Example'} value={example.id} onChange={e => update('fixture', e.target.value)}>
              <Options choices={choices} />
            </select>}
            {compare && <select aria-label="Compare with" value={compare.id} onChange={e => update('compare', e.target.value)}>
              <Options choices={alternatives} />
            </select>}
            <label><input type="checkbox" checked={reduce} onChange={() => update('reduce', reduce ? null : '1')} />Reduced motion</label>
          </div>
          <div className="stages" key={`${qa}-${width}-${reduce}-${replay}`}>
            <Preview {...stage} key={example.id} example={example} draft={props} />
            {compare && <Preview {...stage} key={'compare-' + compare.id} example={compare} draft={compare.props} />}
          </div>
        </section>

        <aside className="inspector">
          {qa ? (
            <>
              <h2>QA fixtures</h2>
              <p>{example.expectsNothing ? 'Expected empty preview. Check the development console for the validation message.' : 'Expected to render.'}</p>
              <p>{example.note}</p>
              <code>{section.id} / {example.id}</code>
            </>
          ) : (
            <>
              <div className="inspector-head">
                <div className="switch">
                  <button aria-pressed={!code} onClick={() => setCode(false)}>Content</button>
                  <button aria-pressed={code} onClick={() => setCode(true)}>JSON</button>
                </div>
                <button title="Reset this example" onClick={() => setDrafts({ ...drafts, [example.id]: undefined })}><RotateCcw /> Reset</button>
              </div>
              <code>{section.id}</code>
              {code ? (
                <textarea className="json" aria-label="Page entry JSON" readOnly value={json} onFocus={event => event.target.select()} />
              ) : (
                <Editor key={example.id} section={section} props={props} change={next => setDrafts({ ...drafts, [example.id]: next })} />
              )}
              <p>Edits stay here until you leave this section. Copy the page entry to keep them.</p>
              {json.includes('"src":') && <p>Copy config embeds images. The JSON view keeps local paths for readability.</p>}
            </>
          )}
        </aside>
      </div>
    </main>
  )
}
