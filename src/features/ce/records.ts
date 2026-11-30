import { STORAGE_KEYS } from '../../types'
import { load, save } from '../../utils/storage'
import { uid } from '../../utils/ids'
import type { CeAttempt, CePaper, CeSentence } from './types'

/* Practice-record store: its own key, kept out of the generic sessions so question-bank stats stay clean. */
export function loadAttempts(): CeAttempt[] {
  return load<CeAttempt[]>(STORAGE_KEYS.ceAttempts, [])
}

export function persistAttempts(attempts: CeAttempt[]): void {
  save(STORAGE_KEYS.ceAttempts, attempts)
}

export function newAttempt(paperId: string, startedAt: number, answers: CeAttempt['answers']): CeAttempt {
  return {
    id: uid('ce'),
    paperId,
    startedAt,
    finishedAt: Date.now(),
    answers,
    score: answers.reduce((sum, a) => sum + a.score, 0),
    total: 10,
  }
}

/** Insert or replace an attempt by id. */
export function upsertAttempt(attempt: CeAttempt): CeAttempt[] {
  const current = loadAttempts()
  const next = [...current.filter((a) => a.id !== attempt.id), attempt]
  persistAttempts(next)
  return next
}

export function attemptsFor(attempts: CeAttempt[], paperId: string): CeAttempt[] {
  return attempts.filter((a) => a.paperId === paperId).sort((a, b) => b.startedAt - a.startedAt)
}

export interface PaperStats {
  count: number
  best: number
  last: number
  lastAt: number
}

export function paperStats(attempts: CeAttempt[], paperId: string): PaperStats | null {
  const list = attemptsFor(attempts, paperId)
  if (!list.length) return null
  return {
    count: list.length,
    best: Math.max(...list.map((a) => a.score)),
    last: list[0].score,
    lastAt: list[0].startedAt,
  }
}

/** Sentences scoring 1 or less, worst first, used to surface weak spots. */
export function weakSentences(attempts: CeAttempt[], papers: CePaper[]): { paper: CePaper; sentence: CeSentence; score: number; at: number }[] {
  const out: { paper: CePaper; sentence: CeSentence; score: number; at: number }[] = []
  for (const attempt of attempts) {
    const paper = papers.find((p) => p.id === attempt.paperId)
    if (!paper) continue
    for (const answer of attempt.answers) {
      if (answer.score > 1) continue
      const sentence = paper.sentences.find((s) => s.no === answer.no)
      if (sentence) out.push({ paper, sentence, score: answer.score, at: attempt.startedAt })
    }
  }
  return out.sort((a, b) => a.score - b.score || b.at - a.at).slice(0, 8)
}

/** Suggested score from ticked scoring points: 2 pts scaled by coverage, rounded to 0.5. */
export function suggestedScore(sentence: CeSentence, ticks: number[]): number {
  const keys = sentence.chunks.map((c, i) => (c.key ? i : -1)).filter((i) => i >= 0)
  if (!keys.length) return 0
  const hit = ticks.filter((i) => keys.includes(i)).length
  return Math.round((2 * hit / keys.length) * 2) / 2
}

export function formatDate(ts: number): string {
  const d = new Date(ts)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}
