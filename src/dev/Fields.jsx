import { useState } from 'react'
import { ImagePlus } from 'lucide-react'
import { artwork } from './examples'

const labels = { cta: 'Call to action', href: 'Link', alt: 'Alternative text', content: 'Markdown', src: 'Image' }
const label = key => labels[key] ?? key.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase())
const hidden = new Set(['id', 'target', 'width', 'height', 'srcSet', 'sizes', 'tap', 'targetId'])
const variants = new Set(['layout', 'position', 'presentation', 'surface', 'mediaBackdrop', 'tone',
  'mediaLayout', 'mediaOnMobile', 'mediaOnTablet', 'mediaCorners', 'layoutOnMobile', 'frame',
  'backdrop', 'shape', 'icon', 'stepNumberStyle', 'mediaVerticalAlignment'])

function ImageField({ media, change, gallery }) {
  const [error, setError] = useState('')
  async function replace(event) {
    const file = event.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onerror = () => setError('Could not read the file.')
    reader.onload = async () => {
      const image = new Image()
      image.src = reader.result
      try {
        await image.decode()
        change({ src: image.src, alt: media.alt, width: image.naturalWidth, height: image.naturalHeight })
        setError('')
      } catch {
        setError('Choose a valid PNG, JPEG, AVIF or WebP image.')
      }
    }
    reader.readAsDataURL(file)
    event.target.value = ''
  }
  return (
    <div className="media-edit">
      {gallery && (
        <div className="swatches">
          {artwork.map(art => (
            <button type="button" key={art.src} title={art.label} aria-label={art.label}
              aria-pressed={media.src === art.src}
              onClick={() => change({ src: art.src, alt: '' })}>
              <img src={art.src} alt="" />
            </button>
          ))}
        </div>
      )}
      <img src={media.src} alt="" />
      <label className="upload">
        <ImagePlus /> Replace image
        <input type="file" accept="image/png,image/jpeg,image/webp,image/avif" onChange={replace} />
      </label>
      {error && <span role="alert">{error}</span>}
    </div>
  )
}

// Only edit content, never expose arbitrary style, identity or layout keys.
// Complete presets own related layout choices that must change together.
function Fields({ value, change, gallery }) {
  if (Array.isArray(value)) {
    return value.map((item, index) => {
      const update = next => change(value.map((entry, i) => i === index ? next : entry))
      if (typeof item === 'string') return <textarea key={index} aria-label={`Line ${index + 1}`} value={item} onChange={e => update(e.target.value)} />
      if (!item || typeof item !== 'object') return null
      return (
        <details key={item.id ?? index}>
          <summary>{index + 1}. {item.title || item.question || item.label || item.text || item.id}</summary>
          <Fields value={item} change={update} />
        </details>
      )
    })
  }
  return Object.entries(value).map(([key, item]) => {
    if (item == null || hidden.has(key)) return null
    const update = next => change({ ...value, [key]: next })
    if (key === 'src') return <ImageField key={key} media={value} change={change} gallery={gallery} />
    if (typeof item === 'object') {
      if (key === 'assumptions') return null
      return (
        <details key={key}>
          <summary>{label(key)} {Array.isArray(item) && <small>{item.length}</small>}</summary>
          <Fields value={item} change={update} gallery={['painting', 'mediaBackdropImage', 'background', 'banner'].includes(key) || artwork.some(art => art.src === item.src)} />
        </details>
      )
    }
    if (typeof item !== 'string' || variants.has(key)) return null
    const long = ['description', 'subtitle', 'body', 'answer', 'content', 'text', 'title', 'quote'].includes(key)
    return (
      <label className="field" key={key}>
        {label(key)}
        {long ? (
          <textarea rows={key === 'content' ? 12 : key === 'body' ? 6 : 2}
            value={item} onChange={event => update(event.target.value)} />
        ) : (
          <input value={item} onChange={event => update(event.target.value)} />
        )}
      </label>
    )
  })
}

const optional = ['eyebrow', 'subtitle', 'note', 'cta', 'action', 'aside', 'disclaimer', 'signature', 'navigation', 'privacyHref', 'termsHref']

export default function Editor({ section, props, change }) {
  const required = section.fixtures.find(f => f.id === 'minimal')?.props ?? {}
  const defaults = section.fixtures.find(f => f.id === 'default')?.props
  const values = {
    ...defaults,
    ...section.examples[0].props,
    ...(section.id === 'hero-split' && {
      note: 'See prices and local times side by side.',
      action: { label: 'Explore the app', href: '#features' },
    }),
    ...(section.id === 'hero-default' && { cta: { label: 'Get started', href: '#start' } }),
  }
  const options = props.layout === 'editorial' ? [] : optional.filter(key => !(key in required) && values[key])
  return (
    <>
      {options.length > 0 && (
        <div className="toggles">
          {options.map(key => (
            <label key={key}>
              <input type="checkbox" checked={key in props} onChange={event => {
                const next = { ...props }
                if (event.target.checked) next[key] = values[key]
                else delete next[key]
                change(next)
              }} />
              {label(key)}
            </label>
          ))}
        </div>
      )}
      <Fields value={props} change={change} />
    </>
  )
}
