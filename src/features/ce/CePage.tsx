import { useMemo, useState } from 'react'
import { STORAGE_KEYS } from '../../types'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { cePapers } from './content'
import type { CeAttempt } from './types'
import { CeSession } from './CeSession'
import { formatDate, paperStats, weakSentences } from './records'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Tag } from '../../components/ui/Tag'

/* Paper list + weak sentences + practice log; opening a paper starts a full practice run. */
export function CePage() {
  const [attempts] = useLocalStorage<CeAttempt[]>(STORAGE_KEYS.ceAttempts, [])
  const list = useMemo(() => [...attempts].sort((a, b) => b.startedAt - a.startedAt), [attempts])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [initialNo, setInitialNo] = useState<number | null>(null)
  const [tab, setTab] = useState<'papers' | 'history'>('papers')
  const [expanded, setExpanded] = useState<string | null>(null)

  const paper = cePapers.find((p) => p.id === activeId)
  if (paper) {
    return <CeSession paper={paper} initialNo={initialNo} onExit={() => { setActiveId(null); setInitialNo(null) }} />
  }

  const weak = weakSentences(list, cePapers)
  const average = list.length ? list.reduce((sum, a) => sum + a.score, 0) / list.length : 0

  return (
    <div className="study-page ce-page">
      <h1 className="page-title">Part C · English-to-Chinese Translation</h1>
      <p className="page-sub">
        One passage of about 400 words with five underlined sentences, 2 points each, 10 points in total, at 20 minutes
        of exam pace. Translate first, then compare each sentence with the reference and the scoring points.
      </p>

      <div className="ce-stats">
        <div className="stat-card">
          <div className="stat-card__num">{list.length}</div>
          <div className="stat-card__label">Practice runs</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__num">{list.length ? average.toFixed(1) : '—'}</div>
          <div className="stat-card__label">Average score (out of 10)</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__num">{cePapers.length}</div>
          <div className="stat-card__label">Past papers available</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__num">{weak.length}</div>
          <div className="stat-card__label">Weak sentences to redo</div>
        </div>
      </div>

      <div className="toolbar study-tabs" style={{ marginTop: 20 }}>
        <button className={`btn${tab === 'papers' ? ' btn--primary' : ''}`} onClick={() => setTab('papers')}>Past papers</button>
        <button className={`btn${tab === 'history' ? ' btn--primary' : ''}`} onClick={() => setTab('history')}>Practice log ({list.length})</button>
      </div>

      {tab === 'papers' && (
        <>
          <Card title="Four steps: from parsing the English to fluent Chinese" className="study-section">
            <ol className="advice-list">
              <li><b>Segment:</b> find subject–verb–object first, then clause by clause — relative clauses, participial phrases, parentheticals. One sense group earns one scoring point.</li>
              <li><b>Get the backbone:</b> render the sentence as &quot;who did what to whom&quot; before attaching the rest. Do not translate word by word from the start.</li>
              <li><b>Reorder:</b> short modifiers are fronted before the noun, long ones split into parallel clauses; passive voice becomes active or subjectless; time, condition and cause clauses move forward where Chinese prefers them.</li>
              <li><b>Polish:</b> make abstract nouns concrete (dietary enthusiasms → a string of diet fads), pick the contextual sense of familiar words, then read the whole sentence once to check nothing is added or lost.</li>
            </ol>
            <p className="muted small" style={{ marginBottom: 0 }}>
              Marking: 2 points per sentence, awarded by scoring point, commonly in 0.5-point steps. Correct meaning with
              clumsy Chinese usually loses 0.5; a wrong key word or a misread structure loses a point or more.
            </p>
          </Card>

          {weak.length > 0 && (
            <Card title="Weak sentences (self-score ≤ 1)" className="study-section">
              <div className="ce-weak">
                {weak.map((item) => (
                  <button
                    key={`${item.paper.id}-${item.sentence.no}-${item.at}`}
                    type="button"
                    className="ce-weak__item"
                    onClick={() => { setInitialNo(item.sentence.no); setActiveId(item.paper.id) }}
                  >
                    <span className="ce-weak__tag">{item.paper.year}</span>
                    <span className="ce-weak__no">Sentence {item.sentence.no}</span>
                    <span className="muted small">　{item.score} / 2</span>
                    <span className="ce-weak__en">{item.sentence.en}</span>
                  </button>
                ))}
              </div>
            </Card>
          )}

          <div className="ce-papers">
            {cePapers.map((p) => {
              const stats = paperStats(list, p.id)
              return (
                <article key={p.id} className="card ce-paper">
                  <div className="ce-paper__head">
                    <span className="ce-paper__year">{p.year}</span>
                    <div>
                      <h2 className="ce-paper__title">{p.title}</h2>
                      <div className="muted small">{p.topic}</div>
                    </div>
                    <div className="ce-paper__side">
                      {stats ? (
                        <>
                          <Tag variant={stats.best >= 8 ? 'success' : stats.best >= 6 ? 'warning' : 'danger'}>
                            Best {stats.best} / 10
                          </Tag>
                          <div className="muted small">{stats.count} run{stats.count === 1 ? '' : 's'} · last {formatDate(stats.lastAt)}</div>
                        </>
                      ) : <span className="muted small">Not started</span>}
                    </div>
                  </div>
                  <p className="ce-paper__source">Source: {p.source}</p>
                  <div className="ce-paper__foot">
                    <span className="muted small">5 sentences · ~400 words · {p.minutes} min</span>
                    <Button variant="primary" onClick={() => { setInitialNo(null); setActiveId(p.id) }}>
                      {stats ? 'Practise again' : 'Start'}
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>
        </>
      )}

      {tab === 'history' && (
        <Card>
          {list.length === 0 ? (
            <p className="muted">No practice runs yet. Pick a paper under &quot;Past papers&quot; to start.</p>
          ) : (
            <div className="ce-history">
              {list.map((attempt) => {
                const p = cePapers.find((x) => x.id === attempt.paperId)
                const open = expanded === attempt.id
                const minutes = Math.max(1, Math.round((attempt.finishedAt - attempt.startedAt) / 60000))
                return (
                  <div key={attempt.id} className="ce-history__row">
                    <button type="button" className="ce-history__main" onClick={() => setExpanded(open ? null : attempt.id)} aria-expanded={open}>
                      <span className="ce-history__date">{formatDate(attempt.startedAt)}</span>
                      <b>{p ? p.title : '(deleted paper)'}</b>
                      <span className="muted small">{minutes} min</span>
                      <Tag variant={attempt.score >= 8 ? 'success' : attempt.score >= 6 ? 'warning' : 'danger'}>{attempt.score} / 10</Tag>
                      <span className="muted small">{open ? 'Collapse' : 'Expand'}</span>
                    </button>
                    {open && (
                      <div className="ce-history__detail">
                        {attempt.answers.map((a) => {
                          const s = p?.sentences.find((x) => x.no === a.no)
                          return (
                            <div key={a.no} className="ce-history__answer">
                              <span className="ce-history__no">Sentence {a.no} · {a.score} / 2</span>
                              <span className="ce-history__text">{a.text || '(no answer)'}</span>
                              {s && <span className="ce-history__ref">Reference: {s.zh}</span>}
                            </div>
                          )
                        })}
                        {p && (
                          <Button variant="ghost" onClick={() => { setInitialNo(null); setActiveId(p.id) }}>Practise this paper again</Button>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      )}
    </div>
  )
}
