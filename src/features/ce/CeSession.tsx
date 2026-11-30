import { useEffect, useRef, useState } from 'react'
import type { CeAttempt, CePaper, CeSentence } from './types'
import { CeText } from './CeText'
import { formatDate, newAttempt, suggestedScore, upsertAttempt } from './records'
import { Button } from '../../components/ui/Button'
import { Tag } from '../../components/ui/Tag'

const STEPS = [0, 0.5, 1, 1.5, 2]

function clock(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function sentenceLabel(no: number): string {
  return `Sentence ${no}`
}

function scoreTag(score: number) {
  const variant = score >= 1.5 ? 'success' : score >= 1 ? 'warning' : 'danger'
  return <Tag variant={variant}>{score} / 2</Tag>
}

interface Props {
  paper: CePaper
  initialNo?: number | null
  onExit: () => void
}

/* One C-E practice run: answer (passage + per-sentence input + timer) → submit → per-sentence self-assessment. */
export function CeSession({ paper, initialNo, onExit }: Props) {
  const [phase, setPhase] = useState<'answering' | 'review'>('answering')
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [attempt, setAttempt] = useState<CeAttempt | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [activeNo, setActiveNo] = useState<number | null>(initialNo ?? null)
  const startedAt = useRef(Date.now())

  useEffect(() => {
    if (phase !== 'answering') return
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [phase])

  useEffect(() => {
    if (!initialNo) return
    const node = document.getElementById(`ce-a-${initialNo}`)
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [initialNo])

  const answered = paper.sentences.filter((s) => (answers[s.no] ?? '').trim()).length
  const limit = paper.minutes * 60
  const overtime = elapsed > limit

  const submit = () => {
    const empty = paper.sentences.filter((s) => !(answers[s.no] ?? '').trim())
    if (empty.length > 0 && !window.confirm(`${empty.length} sentence${empty.length === 1 ? '' : 's'} still empty. Submit anyway? You can still edit afterwards.`)) return
    const next = newAttempt(
      paper.id,
      startedAt.current,
      paper.sentences.map((s) => ({ no: s.no, text: (answers[s.no] ?? '').trim(), score: 0, ticks: [] })),
    )
    upsertAttempt(next)
    setAttempt(next)
    setPhase('review')
  }

  /* Read the latest answer from state, so fast clicks on scoring points do not use stale ticks. */
  const updateAnswer = (no: number, patch: (answer: CeAttempt['answers'][number]) => CeAttempt['answers'][number]) => {
    setAttempt((current) => {
      if (!current) return current
      const answersNext = current.answers.map((a) => (a.no === no ? patch(a) : a))
      const next = { ...current, answers: answersNext, score: answersNext.reduce((sum, a) => sum + a.score, 0) }
      upsertAttempt(next)
      return next
    })
  }

  const grade = (sentence: CeSentence, score: number) => {
    updateAnswer(sentence.no, (answer) => ({ ...answer, score }))
  }

  const toggleTick = (sentence: CeSentence, index: number) => {
    updateAnswer(sentence.no, (answer) => {
      const ticks = answer.ticks.includes(index) ? answer.ticks.filter((i) => i !== index) : [...answer.ticks, index]
      return { ...answer, ticks, score: suggestedScore(sentence, ticks) }
    })
  }

  if (phase === 'answering') {
    return (
      <div className="study-page ce-page">
        <div className="ce-bar">
          <Button variant="ghost" onClick={onExit}>← Back to papers</Button>
          <div className="ce-bar__title">
            <b>{paper.title}</b>
            <span className="muted small">　{paper.year} · suggested {paper.minutes} min · 5 sentences × 2 pts</span>
          </div>
          <div className={`ce-clock${overtime ? ' ce-clock--over' : ''}`}>
            <span className="ce-clock__num">{clock(Math.abs(limit - elapsed))}</span>
            <span className="ce-clock__label">{overtime ? 'over' : 'left'}</span>
          </div>
          <Button variant="primary" onClick={submit}>Submit</Button>
        </div>

        <div className="ce-split">
          <section className="card ce-passage" aria-label="Passage">
            <div className="ce-source">
              <div className="form-label">Passage · underlined sentences 46–50</div>
              <p className="muted small" style={{ margin: '0 0 10px' }}>
                {paper.topic}　Source: {paper.source}
              </p>
            </div>
            <CeText paragraphs={paper.paragraphs} activeNo={activeNo} onPick={(no) => {
              setActiveNo(no)
              document.getElementById(`ce-a-${no}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }} />
          </section>

          <section className="ce-answers" aria-label="Your translations">
            {paper.sentences.map((sentence) => (
              <div
                key={sentence.no}
                id={`ce-a-${sentence.no}`}
                className={`card ce-answer${activeNo === sentence.no ? ' ce-answer--active' : ''}`}
                onFocus={() => setActiveNo(sentence.no)}
              >
                <div className="ce-answer__head">
                  <b>{sentenceLabel(sentence.no)}</b>
                  <span className="muted small">2 pts</span>
                </div>
                <p className="ce-answer__src">{sentence.en}</p>
                <label className="form-label" htmlFor={`ce-input-${sentence.no}`}>Your translation</label>
                <textarea
                  id={`ce-input-${sentence.no}`}
                  className="textarea"
                  style={{ minHeight: 92 }}
                  placeholder="Translate sentence by sentence. Watch clauses, passive voice and pronoun reference…"
                  value={answers[sentence.no] ?? ''}
                  onChange={(event) => setAnswers((prev) => ({ ...prev, [sentence.no]: event.target.value }))}
                />
                <div className="muted small" style={{ textAlign: 'right' }}>
                  {(answers[sentence.no] ?? '').trim().length} chars
                </div>
              </div>
            ))}
            <div className="card card--flat ce-submit">
              <span className="muted small">Answered {answered} / 5</span>
              <Button variant="primary" onClick={submit}>Submit and compare</Button>
            </div>
          </section>
        </div>
      </div>
    )
  }

  const total = attempt?.score ?? 0
  return (
    <div className="study-page ce-page">
      <div className="ce-bar">
        <Button variant="ghost" onClick={onExit}>← Back to papers</Button>
        <div className="ce-bar__title">
          <b>{paper.title}</b>
          <span className="muted small">　{formatDate(startedAt.current)} · {clock(elapsed)}</span>
        </div>
        <div className="ce-total">
          <span className="ce-total__num">{total}</span>
          <span className="muted"> / 10</span>
        </div>
        <Button variant="primary" onClick={onExit}>Save and exit</Button>
      </div>

      <div className="card card--flat ce-hint">
        <b>How to self-assess:</b> tick the scoring points (★ units) your translation covers — the suggested score
        follows; then adjust against the reference translation. Each sentence is worth 2 points, usually awarded in
        0.5-point steps per unit. Sentences that score low are collected on the paper list under weak sentences.
      </div>

      {paper.sentences.map((sentence) => {
        const answer = attempt?.answers.find((a) => a.no === sentence.no)
        const score = answer?.score ?? 0
        const ticks = answer?.ticks ?? []
        const keyChunks = sentence.chunks.map((chunk, index) => ({ chunk, index })).filter((x) => x.chunk.key)
        const notes = sentence.chunks.filter((chunk) => chunk.core)
        return (
          <section className="card ce-review" key={sentence.no}>
            <div className="ce-review__head">
              <b>{sentenceLabel(sentence.no)}</b>
              {scoreTag(score)}
              <span className="muted small">suggested {suggestedScore(sentence, ticks)} / 2</span>
            </div>
            <p className="ce-review__src">{sentence.en}</p>

            <div className="ce-compare">
              <div>
                <div className="form-label">Your translation</div>
                <p className="ce-compare__mine">{answer?.text?.trim() ? answer.text : '(no answer)'}</p>
              </div>
              <div>
                <div className="form-label">Reference translation</div>
                <p className="ce-compare__ref">{sentence.zh}</p>
              </div>
            </div>

            <div className="form-label" style={{ marginTop: 14 }}>Scoring points — tick the units your translation covers</div>
            <div className="ce-keys">
              {keyChunks.map(({ chunk, index }) => {
                const on = ticks.includes(index)
                return (
                  <button
                    key={index}
                    type="button"
                    className={`ce-key${on ? ' ce-key--on' : ''}`}
                    onClick={() => toggleTick(sentence, index)}
                    aria-pressed={on}
                  >
                    <span className="ce-key__star">{on ? '★' : '☆'}</span>
                    <span className="ce-key__body">
                      <span className="ce-key__en">{chunk.en}</span>
                      <span className="ce-key__zh">{chunk.zh}</span>
                    </span>
                    {chunk.role && <span className="ce-key__role">{chunk.role}</span>}
                  </button>
                )
              })}
            </div>

            {notes.length > 0 && (
              <details className="ce-notes">
                <summary>Notes on difficulty and word order ({notes.length})</summary>
                <ul>
                  {notes.map((chunk, index) => (
                    <li key={index}>
                      <b>{chunk.core}</b>
                      <span className="ce-notes__detail">{chunk.detail}</span>
                    </li>
                  ))}
                </ul>
                {sentence.order && <p className="ce-notes__order"><b>Word order: </b>{sentence.order}</p>}
              </details>
            )}

            <div className="ce-score">
              <span className="form-label" style={{ margin: 0 }}>Self-score</span>
              {STEPS.map((step) => (
                <button
                  key={step}
                  type="button"
                  className={`ce-score__btn${score === step ? ' ce-score__btn--on' : ''}`}
                  onClick={() => grade(sentence, step)}
                >
                  {step}
                </button>
              ))}
            </div>
          </section>
        )
      })}

      <div className="card card--flat ce-hint">
        <b>Next step:</b> copy sentences scoring under 1.5 into your error log and label each one as a wrong word
        sense, a broken structure, or awkward Chinese. Redo the same paper two days later and compare only whether
        the Chinese reads more smoothly.
      </div>

      <div className="flex-row" style={{ justifyContent: 'center', marginTop: 18 }}>
        <Button onClick={onExit}>Back to papers</Button>
        <Button variant="primary" onClick={() => { setPhase('answering'); setAttempt(null); setAnswers({}); setElapsed(0); startedAt.current = Date.now() }}>
          Try again
        </Button>
      </div>
    </div>
  )
}
