import { useState } from 'react'
import type { Question, SubQuestion } from '../../types'
import { PassageRenderer } from './PassageRenderer'
import type { BlockProps } from './types'
import { QuestionProvenance } from './QuestionProvenance'
import { Modal } from '../ui/Modal'

const ANNOTATION_LABELS = {
  claim: "Claim",
  evidence: "Evidence",
  attitude: "Attitude",
  keyword: "Keywords",
} as const

const FORMATS = [
  { id: 'abstract', label: 'Abstract' },
  { id: 'pubmed', label: 'PubMed' },
  { id: 'pmid', label: 'PMID' },
] as const

type Format = (typeof FORMATS)[number]['id']

/* Illustrative record metadata: every value is derived from the question id so that
 * a given article keeps the same citation, PMID and DOI across visits. */
function mockMetadata(question: Question) {
  const seed = [...question.id].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  const pool = ['Chen L', 'Wang J', 'Liu Y', 'Zhang H', 'Zhao M', 'Sun Q', 'Li X', 'Wu K', 'Park S', 'Novak P']
  const year = 2024 - (seed % 3)
  const volume = 620 + (seed % 20)
  const issue = 1 + (seed % 4)
  const firstPage = 10 + (seed % 90)
  const authors = Array.from({ length: 3 + (seed % 3) }, (_, i) => pool[(seed + i * 3) % pool.length])
  const journal = question.sourceLabel === 'Exam-density series' ? 'Stud. Rev. Engl.' : question.sourceLabel
  return {
    journal,
    year,
    volume,
    issue,
    pages: `${firstPage}-${firstPage + Math.max(question.items.length, 2)}`,
    authors,
    doi: `10.1000/ekw.${question.id.replace(/[^a-z0-9]/gi, '')}`,
    pmid: String(30000000 + ((seed * 7919) % 9999999)),
    epub: `${year} Sep ${1 + (seed % 27)}`,
  }
}

/* Article layout modelled on a PubMed record page: authors with affiliations,
 * journal citation, identifier line, format switcher, abstract, keywords,
 * publication types, similar articles, and the record toolbar. */
export function PubMedReadingView({ question, answers, onAnswer, uncertain, onUncertain, related = [], onOpenRelated }: BlockProps) {
  const annotations = question.passageAnnotations ?? []
  const meta = mockMetadata(question)
  const [format, setFormat] = useState<Format>('abstract')
  const [showAffiliations, setShowAffiliations] = useState(false)
  const [citeOpen, setCiteOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const title = question.title.replace(/^Reading\s*·?\s*/, '')
  const citationLine = `${meta.journal}. ${meta.year} Oct;${meta.volume}(${meta.issue}):${meta.pages}. doi: ${meta.doi}. Epub ${meta.epub}.`
  const keywords = [...new Set((question.vocabNotes ?? []).map(note => note.trim().split(/\s+/)[0]).filter(Boolean))].slice(0, 8)
  const amaCitation = `${meta.authors.join(', ')}. ${title}. ${meta.journal}. ${meta.year} Oct;${meta.volume}(${meta.issue}):${meta.pages}. doi:${meta.doi}`

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setNotice(`${label} copied`)
    } catch {
      setNotice('Copy unavailable in this browser')
    }
    window.setTimeout(() => setNotice(''), 2000)
  }

  return (
    <>
      <div className="pm-article">
        <article className="pm-article__main">
          <h1 className="pm-title" id="reading-title">{title}</h1>

          <div className="pm-authors">
            {meta.authors.map((author, i) => (
              <span key={author + i}>
                {i > 0 ? ', ' : ''}
                {author}
                <sup className="pm-authors__sup">{i + 1}</sup>
              </span>
            ))}
            <span>.</span>
            <button
              type="button"
              className="pm-affil-toggle"
              aria-expanded={showAffiliations}
              onClick={() => setShowAffiliations(v => !v)}
            >
              Affiliations {showAffiliations ? '▴' : '▾'}
            </button>
          </div>

          {showAffiliations && (
            <div className="pm-affiliations">
              <p><sup>1</sup> Department of Cognitive Science, Example University, Springfield, USA.</p>
              <p><sup>2</sup> Center for Language Studies, Example Institute, Boston, USA.</p>
              <p className="muted">Illustrative affiliations for a practice article.</p>
            </div>
          )}

          <div className="pm-cit" title="Illustrative citation for a practice article">
            {citationLine}
          </div>

          <div className="pm-ids">
            <span><b>PMID:</b> {meta.pmid}</span>
            <span className="pm-ids__sep">·</span>
            <span><b>DOI:</b> {meta.doi}</span>
          </div>

          <div className="pm-format">
            <span className="pm-format__label">Format:</span>
            <select
              className="pm-format__select"
              value={format}
              aria-label="Record format"
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              {FORMATS.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
            </select>
          </div>

          {format === 'abstract' && (
            <section className="pm-section" id="reading-passage">
              <h2 className="pm-section__title">Abstract</h2>
              <div className="pm-section__content">
                <PassageRenderer text={question.passage ?? ''} annotations={annotations} />
              </div>

              {annotations.length > 0 && (
                <div className="notes-panel">
                  <div className="pm-aside__label" style={{ marginBottom: 8 }}> Structure notes </div>
                  {annotations.map((a) => (
                    <div
                      key={a.id}
                      className="notes-item"
                      onClick={() => document.getElementById(`ann-${a.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                    >
                      <span className={`notes-item__type notes-item__type--${a.type}`}>{ANNOTATION_LABELS[a.type]}</span>
                      <span>
                        {a.note}
                        <span className="muted"> 「{a.text.length > 40 ? `${a.text.slice(0, 40)}…` : a.text}」</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {format === 'pubmed' && (
            <section className="pm-section" id="reading-passage">
              <h2 className="pm-section__title">PubMed format</h2>
              <div className="pm-section__content pm-record-format">
                <p>1. {meta.journal}. {meta.year} Oct;{meta.volume}({meta.issue}):{meta.pages}.</p>
                <p className="pm-record-format__title">{title}.</p>
                <p>{meta.authors.join(', ')}. {meta.journal}. {meta.year} Oct;{meta.volume}({meta.issue}):{meta.pages}. doi: {meta.doi}. PMID: {meta.pmid}.</p>
              </div>
            </section>
          )}

          {format === 'pmid' && (
            <section className="pm-section" id="reading-passage">
              <h2 className="pm-section__title">PMID</h2>
              <div className="pm-section__content pm-record-format">
                <p className="pm-record-format__pmid">{meta.pmid}</p>
                <p>PMID: {meta.pmid} — identifier assigned to this practice record.</p>
              </div>
            </section>
          )}

          {question.items.map((item, i) => (
            <QuestionSection
              key={item.id}
              item={item}
              index={i + 1}
              selected={(answers[item.id] ?? [''])[0] ?? ''}
              uncertain={uncertain[item.id] ?? false}
              onAnswer={onAnswer}
              onUncertain={onUncertain}
            />
          ))}

          {keywords.length > 0 && (
            <section className="pm-section" id="pm-keywords">
              <h2 className="pm-section__title">Keywords</h2>
              <div className="pm-section__content pm-keywords">
                {keywords.map(word => (
                  <button key={word} type="button" className="pm-keyword" onClick={() => window.dispatchEvent(new Event('ekw:dictionary-open'))}>
                    {word}
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="pm-section" id="pm-types">
            <h2 className="pm-section__title">Publication types</h2>
            <div className="pm-section__content">
              <ul className="pm-plain-list">
                <li>Journal Article</li>
                <li>Review</li>
              </ul>
            </div>
          </section>

          {related.length > 0 && (
            <section className="pm-section" id="pm-similar">
              <h2 className="pm-section__title">Similar articles</h2>
              <div className="pm-section__content">
                {related.map(item => (
                  <div className="pm-similar" key={item.id}>
                    <button type="button" className="pm-similar__title" onClick={() => onOpenRelated?.(item.id)}>
                      {item.title}
                    </button>
                    <div className="pm-similar__meta">
                      {item.sourceLabel} · {item.items.length} questions · {item.suggestedMinutes ?? 5} min
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="pm-format pm-format--bottom">
            <span className="pm-format__label">Format:</span>
            {FORMATS.map(f => (
              <button
                key={f.id}
                type="button"
                className={`pm-format__link${format === f.id ? ' is-active' : ''}`}
                onClick={() => setFormat(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <QuestionProvenance question={question} />
        </article>

        <aside className="pm-aside">
          <div className="pm-aside__box">
            <div className="pm-aside__label">Full text links</div>
            <button className="pm-aside__btn pm-aside__btn--secondary" type="button" onClick={() => jump('reading-passage')}><span style={{ color: 'var(--c-danger)', fontWeight: 700 }}>FREE</span> Full-text close reading</button>
            <button className="pm-aside__btn pm-aside__btn--secondary" type="button" onClick={() => jump(`question-${question.items[0]?.id}`)}>Exam reading questions</button>
          </div>

          <div className="pm-aside__box">
            <div className="pm-aside__label">Actions</div>
            <button className="pm-aside__btn" type="button" onClick={() => setCiteOpen(true)}>Cite</button>
            <button className="pm-aside__btn" type="button" onClick={() => copy(window.location.href, 'Link')}>Share</button>
            <button className="pm-aside__btn" type="button" onClick={() => copy(window.location.href, 'Permalink')}>Permalink</button>
            <button className="pm-aside__btn" type="button" onClick={() => window.print()}>Print</button>
            <button className="pm-aside__btn" type="button" onClick={() => window.dispatchEvent(new Event('ekw:dictionary-open'))}> 📖 Look up word </button>
            <button className="pm-aside__btn" type="button" onClick={() => jump('reading-title')}> ↑ Back to title </button>
            {notice && <div className="pm-aside__notice">{notice}</div>}
          </div>

          <div className="pm-aside__box">
            <div className="pm-aside__label">Page navigation</div>
            {[
              ['Title & authors', 'reading-title'],
              ['Abstract', 'reading-passage'],
              ['Keywords', 'pm-keywords'],
              ['Publication types', 'pm-types'],
              ['Similar articles', 'pm-similar'],
            ].map(([label, target]) => (
              <button key={target} className="pm-aside__link" type="button" onClick={() => jump(target)}>{label}</button>
            ))}
          </div>

          <div className="pm-aside__box">
            <div className="pm-aside__label">Questions</div>
            {question.items.map((it, index) => (
              <button key={it.id} className="pm-aside__link" type="button" title={it.stem ?? ''} onClick={() => jump(`question-${it.id}`)}>
                {index + 1}. {it.stem && it.stem.length > 34 ? `${it.stem.slice(0, 34)}…` : it.stem ?? ''}
              </button>
            ))}
          </div>
        </aside>
      </div>

      {citeOpen && (
        <Modal
          title="Cite this article"
          onClose={() => setCiteOpen(false)}
          footer={<button className="btn btn--primary" type="button" onClick={() => copy(amaCitation, 'Citation')}>Copy citation</button>}
        >
          <div className="pm-cite">
            <p className="pm-cite__label">AMA</p>
            <p className="pm-cite__text">{amaCitation}.</p>
            <p className="pm-cite__label">APA</p>
            <p className="pm-cite__text">
              {meta.authors.map(a => {
                const [last, initials] = a.split(' ')
                return `${last}, ${initials?.replace(/[^A-Z]/g, '').split('').join('. ')}.`
              }).join(' ')} ({meta.year}). {title}. {meta.journal}, {meta.volume}({meta.issue}), {meta.pages}. https://doi.org/{meta.doi}
            </p>
            <p className="muted">Illustrative citation for a practice article; the identifiers are generated from the article id.</p>
          </div>
        </Modal>
      )}
    </>
  )
}

function QuestionSection({
  item, index, selected, uncertain, onAnswer, onUncertain,
}: {
  item: SubQuestion
  index: number
  selected: string
  uncertain: boolean
  onAnswer: (itemId: string, a: string[]) => void
  onUncertain: (itemId: string, v: boolean) => void
}) {
  return (
    <div className="pm-section" id={`question-${item.id}`}>
      <h2 className="pm-section__title">Question {index}</h2>
      <div className="pm-section__content">
        <p style={{ marginBottom: 10 }}>{item.stem}</p>
        {(item.options ?? []).map((o, idx) => (
          <div
            key={o.id}
            role="radio"
            aria-checked={selected === o.id}
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onAnswer(item.id, [o.id]) } }}
            className={`option${selected === o.id ? ' option--selected' : ''}`}
            onClick={() => onAnswer(item.id, [o.id])}
          >
            <span className="option__letter">{String.fromCharCode(65 + idx)}.</span>
            <span>{o.text}</span>
          </div>
        ))}
        <label className="small muted" style={{ display: 'inline-flex', gap: 6, marginTop: 6 }}>
          <input
            type="checkbox"
            checked={uncertain}
            onChange={(e) => onUncertain(item.id, e.target.checked)}
          />
          Uncertain (to prevent &quot;lucky guesses&quot; from slipping into the wrong-question archive)
        </label>
      </div>
    </div>
  )
}
