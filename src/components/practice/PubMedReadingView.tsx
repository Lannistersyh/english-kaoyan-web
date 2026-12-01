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

/* Compact inline icons for the record toolbar, modelled on the PubMed icon set. */
const icons = {
  cite: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h6v6H9v4H5v-6a4 4 0 0 1 2-4Zm10 0h-3v6h4v4h4v-6a4 4 0 0 0-5-4Z" fill="currentColor" /></svg>,
  bookmark: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4V3Z" fill="none" stroke="currentColor" strokeWidth="2" /></svg>,
  share: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="18" cy="6" r="3" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="18" cy="18" r="3" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" stroke="currentColor" strokeWidth="2" /></svg>,
  eye: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3" fill="currentColor" /></svg>,
  star: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 6.2 6.7.6-5 4.6 1.4 6.6L12 17.8 6.1 21l1.4-6.6-5-4.6 6.7-.6L12 3Z" fill="currentColor" /></svg>,
  heart: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-8-4.6-8-10a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.4-8 10-8 10Z" fill="currentColor" /></svg>,
  trash: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M9 7V4h6v3M7 7l1 14h8l1-14" fill="none" stroke="currentColor" strokeWidth="2" /></svg>,
  external: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>,
  pencil: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4Z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m13.5 6.5 4 4" stroke="currentColor" strokeWidth="2" /></svg>,
}

function ExternalIcon() {
  return <span className="pm-external" aria-hidden="true">{icons.external}</span>
}

/* Illustrative record metadata: every value is derived from the question id so that
 * a given article keeps the same citation, PMID and DOI across visits. */
function mockMetadata(question: Question) {
  const seed = [...question.id].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  const pool = ['Luca A', 'Andrea V', 'Fouzia B', 'Matteo D', 'Alessandro G', 'Marcello C', 'Michele A', 'Gaetano L', 'Laura R', 'Sara C', 'Elisabetta E', 'Silvia D']
  const year = 2024 - (seed % 3)
  const volume = 620 + (seed % 20)
  const issue = 1 + (seed % 4)
  const firstPage = 10 + (seed % 90)
  const authors = Array.from({ length: 3 + (seed % 4) }, (_, i) => pool[(seed + i * 5) % pool.length])
  const journal = question.sourceLabel === 'Exam-density series' ? 'Sage Journals' : question.sourceLabel
  return {
    journal,
    year,
    volume,
    issue,
    pages: `${firstPage}-${firstPage + Math.max(question.items.length, 2)}`,
    authors,
    doi: `10.1177/${3008916 + (seed % 900)}`,
    pmid: String(30000000 + ((seed * 7919) % 9999999)),
    pmcid: String(11000000 + ((seed * 104729) % 1999999)),
    epub: `${year} Apr ${1 + (seed % 27)}`,
    timesCited: seed % 14,
    heat: 20 + (seed % 41),
  }
}

/* Article layout modelled on the current PubMed record page: citation strip, serif
 * record typography, author links, identifier line, metrics, blue-bar Abstract
 * heading with annotation tools, badge/actions sidebar, LinkOut block. */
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
          <div className="pm-cit" title="Illustrative citation for a practice article">
            {citationLine}
          </div>

          <h1 className="pm-title" id="reading-title">{title}</h1>

          <div className="pm-authors">
            {meta.authors.map((author, i) => (
              <span key={author + i} className="pm-authors__item">
                <button type="button" className="pm-author-link" onClick={() => setShowAffiliations(true)}>
                  {author}
                  <sup className="pm-authors__sup">{i + 1}</sup>
                </button>
                {i < meta.authors.length - 1 ? ',' : '.'}
              </span>
            ))}
          </div>

          <button
            type="button"
            className="pm-affil-toggle"
            aria-expanded={showAffiliations}
            onClick={() => setShowAffiliations(v => !v)}
          >
            Affiliations <span className="pm-affil-toggle__sign">{showAffiliations ? '−' : '+'}</span> {showAffiliations ? 'collapse' : 'expand'}
          </button>

          {showAffiliations && (
            <div className="pm-affiliations">
              <p><sup>1</sup> Department of Cognitive Science, Example University, Springfield, USA.</p>
              <p><sup>2</sup> Center for Language Studies, Example Institute, Boston, USA.</p>
              <p className="muted">Illustrative affiliations for a practice article.</p>
            </div>
          )}

          <div className="pm-ids">
            <span><b>PMID:</b> {meta.pmid}</span>
            <span><b>PMCID:</b> PMC{meta.pmcid}</span>
            <span><b>DOI:</b> {meta.doi}<ExternalIcon /></span>
          </div>

          <div className="pm-metrics">
            Times Cited: {meta.timesCited}
            <span className="pm-metrics__sep" />
            Heat: {meta.heat}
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
            <section className="pm-section pm-abstract" id="reading-passage">
              <div className="pm-section__head">
                <h2 className="pm-section__title pm-section__title--bar">Abstract</h2>
                <div className="pm-abstract__tools" aria-label="Abstract tools">
                  <button type="button" className="pm-tool pm-tool--red" title="Highlight claims">{icons.pencil}</button>
                  <button type="button" className="pm-tool pm-tool--amber" title="Highlight evidence">{icons.pencil}</button>
                  <button type="button" className="pm-tool pm-tool--blue" title="Highlight key terms">{icons.pencil}</button>
                  <button type="button" className="pm-tool pm-tool--round" title="What are these tools?">?</button>
                </div>
              </div>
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
              <div className="pm-section__head"><h2 className="pm-section__title pm-section__title--bar">PubMed format</h2></div>
              <div className="pm-section__content pm-record-format">
                <p>1. {meta.journal}. {meta.year} Oct;{meta.volume}({meta.issue}):{meta.pages}.</p>
                <p className="pm-record-format__title">{title}.</p>
                <p>{meta.authors.join(', ')}. {meta.journal}. {meta.year} Oct;{meta.volume}({meta.issue}):{meta.pages}. doi: {meta.doi}. PMID: {meta.pmid}.</p>
              </div>
            </section>
          )}

          {format === 'pmid' && (
            <section className="pm-section" id="reading-passage">
              <div className="pm-section__head"><h2 className="pm-section__title pm-section__title--bar">PMID</h2></div>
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
              <div className="pm-section__head"><h2 className="pm-section__title pm-section__title--bar">Keywords</h2></div>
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
            <div className="pm-section__head"><h2 className="pm-section__title pm-section__title--bar">Publication types</h2></div>
            <div className="pm-section__content">
              <ul className="pm-plain-list">
                <li>Journal Article</li>
                <li>Review</li>
              </ul>
            </div>
          </section>

          {related.length > 0 && (
            <section className="pm-section" id="pm-similar">
              <div className="pm-section__head"><h2 className="pm-section__title pm-section__title--bar">Similar articles</h2></div>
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

          <section className="pm-linkout" id="pm-linkout">
            <h2 className="pm-linkout__title">LinkOut - more resources</h2>
            <h3 className="pm-linkout__group">Full Text Sources</h3>
            <ul className="pm-linkout__list">
              <li><a href="https://www.ncbi.nlm.nih.gov/pmc/" target="_blank" rel="noreferrer">PubMed Central</a></li>
              <li><a href="https://www.atyp.com/" target="_blank" rel="noreferrer">Atypon <ExternalIcon /></a></li>
            </ul>
            <h3 className="pm-linkout__group">Medical</h3>
            <ul className="pm-linkout__list">
              <li><a href="https://medlineplus.gov/" target="_blank" rel="noreferrer">MedlinePlus Health Information</a></li>
            </ul>
          </section>

          <QuestionProvenance question={question} />
        </article>

        <aside className="pm-aside">
          <div className="pm-journal-box">
            <div className="pm-journal-box__name">{meta.journal}</div>
            <div className="pm-journal-box__sub">Open access full text</div>
          </div>

          <div className="pm-badges">
            <span className="pm-badge pm-badge--free"><span className="pm-badge__free">FREE</span> Full text</span>
            <span className="pm-badge pm-badge--pmc"><span className="pm-badge__pmc">PMC</span></span>
          </div>
          <span className="pm-badge pm-badge--doi"><span className="pm-badge__doi">DOI</span> Digital Object Identifier</span>
          <span className="pm-badge pm-badge--ft"><span className="pm-badge__ft">▤</span> Full-text Link</span>

          <div className="pm-aside__box">
            <div className="pm-aside__label">Actions</div>
            <button className="pm-action" type="button" onClick={() => setCiteOpen(true)}>{icons.cite} Cite</button>
            <button className="pm-action" type="button" onClick={() => copy(window.location.href, 'Link')}>{icons.bookmark} Collections</button>
            <button className="pm-action" type="button" onClick={() => copy(window.location.href, 'Permalink')}>{icons.share} Permalink</button>
            <div className="pm-icon-row">
              <button className="pm-icon-btn pm-icon-btn--eye" type="button" title="Save" onClick={() => copy(window.location.href, 'Link')}>{icons.eye}</button>
              <button className="pm-icon-btn" type="button" title="Recommend" onClick={() => setNotice('Recommendation saved')}>{icons.star}</button>
              <button className="pm-icon-btn" type="button" title="Favorite" onClick={() => setNotice('Added to favorites')}>{icons.heart}</button>
              <button className="pm-icon-btn" type="button" title="Remove" onClick={() => setNotice('Removed from this list')}>{icons.trash}</button>
            </div>
            <button className="pm-export" type="button" onClick={() => setCiteOpen(true)}>⧉ Export to citation manager</button>
            {notice && <div className="pm-aside__notice">{notice}</div>}
          </div>

          <div className="pm-aside__box">
            <div className="pm-aside__label">Experimental resource</div>
            <div className="pm-linked">Linked Discoveries</div>
          </div>

          <div className="pm-aside__box">
            <div className="pm-aside__label">Page navigation</div>
            {[
              ['Title & authors', 'reading-title'],
              ['Abstract', 'reading-passage'],
              ['Keywords', 'pm-keywords'],
              ['Publication types', 'pm-types'],
              ['Similar articles', 'pm-similar'],
              ['LinkOut', 'pm-linkout'],
            ].map(([label, target]) => (
              <button key={target} className="pm-aside__link pm-aside__link--chevron" type="button" onClick={() => jump(target)}>‹ {label}</button>
            ))}
          </div>

          <div className="pm-aside__box">
            <div className="pm-aside__label">Questions</div>
            {question.items.map((it, index) => (
              <button key={it.id} className="pm-aside__link pm-aside__link--chevron" type="button" title={it.stem ?? ''} onClick={() => jump(`question-${it.id}`)}>
                ‹ {index + 1}. {it.stem && it.stem.length > 34 ? `${it.stem.slice(0, 34)}…` : it.stem ?? ''}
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
      <div className="pm-section__head">
        <h2 className="pm-section__title pm-section__title--bar">Question {index}</h2>
      </div>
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
