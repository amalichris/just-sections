import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import requireProps from '../requireProps'
import './FaqDefault.css'

const ANSWER_LINK_PATTERN = /\[([^\]]+)\]\(((?:\/|https:\/\/|mailto:)[^)]+)\)/g

function renderAnswer(answer) {
  const content = []
  let lastIndex = 0

  for (const match of answer.matchAll(ANSWER_LINK_PATTERN)) {
    const [source, label, href] = match
    const internal = /^\/(?![/\\])/.test(href)
    const start = match.index ?? 0

    if (start > lastIndex) content.push(answer.slice(lastIndex, start))
    content.push(
      <a
        key={`answer-link-${start}`}
        href={href}
        target={internal ? undefined : '_blank'}
        rel={internal ? undefined : 'noreferrer'}
      >
        {label}
      </a>,
    )
    lastIndex = start + source.length
  }

  content.push(answer.slice(lastIndex))
  return content
}

/**
 * @param {object} props
 * @param {string} props.title Required section heading.
 * @param {{ id: string, question: string, answer: string }[]} props.items
 *   Required accordion entries, one or more, each with a unique `id`. Newline
 *   characters in an answer are rendered as line breaks. Markdown-style links
 *   with root-relative, HTTPS, or mailto destinations are rendered as anchors.
 * @param {string} [props.eyebrow] Uppercase label above the title.
 * @param {string} [props.subtitle] Supporting copy below the title.
 * @param {'parchment' | 'ivory'} [props.surface='parchment'] Section surface.
 * @param {string} [props.id] Section id, defaults to `faq`.
 * @param {(event: { sectionId: string, interaction: 'item_opened', itemId: string }) => void}
 *   [props.onInteraction] Called when a closed item opens.
 */
export default function FaqDefault({
  title,
  items,
  eyebrow,
  subtitle,
  surface = 'parchment',
  id = 'faq',
  onInteraction,
}) {
  const [openItemId, setOpenItemId] = useState(null)
  const instanceId = useId().replaceAll(':', '')
  const titleId = `${id}-${instanceId}-title`

  function toggleItem(itemId) {
    const isOpening = openItemId !== itemId

    setOpenItemId(isOpening ? itemId : null)

    if (isOpening) {
      onInteraction?.({ sectionId: id, interaction: 'item_opened', itemId })
    }
  }

  if (requireProps('FaqDefault', { title, items })) return null

  const surfaceClass = surface === 'ivory' ? 'faq-default--ivory' : 'faq-default--parchment'

  return (
    <section id={id} className={`faq-default ${surfaceClass}`} aria-labelledby={titleId}>
      <div className="faq-default__layout">
        <header className="faq-default__intro">
          {eyebrow ? <p className="faq-default__eyebrow">{eyebrow}</p> : null}
          <h2 id={titleId}>{title}</h2>
          {subtitle ? <p className="faq-default__subtitle">{subtitle}</p> : null}
        </header>

        <div className="faq-default__accordion">
          {items.map((item) => {
            const isOpen = openItemId === item.id
            const questionId = `${id}-${instanceId}-${item.id}-question`
            const answerId = `${id}-${instanceId}-${item.id}-answer`

            return (
              <article key={item.id} className={`faq-default__item${isOpen ? ' faq-default__item--open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-default__icon" aria-hidden="true">
                      <Plus size={24} strokeWidth={1.75} />
                    </span>
                  </button>
                </h3>

                <div
                  id={answerId}
                  className="faq-default__answer"
                  role="region"
                  aria-labelledby={questionId}
                  inert={!isOpen}
                >
                  <div>
                    <p>{renderAnswer(item.answer)}</p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
