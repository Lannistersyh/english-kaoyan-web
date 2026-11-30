/* Renders the passage: [[46]]…[[/46]] markers become numbered, underlined sentence buttons. */
const MARK = /\[\[(\d+)\]\]([\s\S]*?)\[\[\/\1\]\]/g

interface Marked {
  no: number
  text: string
}

export function parseMarks(paragraphs: string[]): { blocks: (string | Marked)[][] } {
  const blocks = paragraphs.map((paragraph) => {
    const parts: (string | Marked)[] = []
    let last = 0
    for (const match of paragraph.matchAll(MARK)) {
      const index = match.index ?? 0
      if (index > last) parts.push(paragraph.slice(last, index))
      parts.push({ no: Number(match[1]), text: match[2] })
      last = index + match[0].length
    }
    if (last < paragraph.length) parts.push(paragraph.slice(last))
    return parts
  })
  return { blocks }
}

export function CeText({ paragraphs, activeNo, onPick }: {
  paragraphs: string[]
  activeNo?: number | null
  onPick?: (no: number) => void
}) {
  const { blocks } = parseMarks(paragraphs)
  return (
    <div className="ce-text">
      {blocks.map((parts, index) => (
        <p key={index} className="ce-text__p">
          {parts.map((part, i) => {
            if (typeof part === 'string') return <span key={i}>{part}</span>
            const active = activeNo === part.no
            return (
              <button
                key={i}
                type="button"
                className={`ce-mark${active ? ' ce-mark--active' : ''}`}
                onClick={() => onPick?.(part.no)}
                title={`Jump to the answer box for sentence ${part.no}`}
              >
                <sup className="ce-mark__no">{part.no}</sup>
                <span className="ce-mark__body">{part.text}</span>
              </button>
            )
          })}
        </p>
      ))}
    </div>
  )
}
