/* Data model for the C-E translation trainer (English I, Part C).
 * Deliberately separate from the Question model: it never enters builtinQuestions, so objective-question
 * statistics and the English-only content check are unaffected. */

/** One sense group (scoring unit). key = true means it is an actual scoring point in marking. */
export interface CeChunk {
  en: string
  role: string
  zh: string
  key: boolean
  core: string
  detail: string
}

/** One underlined sentence (46–50), worth 2 points. */
export interface CeSentence {
  no: number
  en: string
  zh: string
  order: string
  chunks: CeChunk[]
}

/** A full Part C paper: a ~400-word passage plus five underlined sentences. */
export interface CePaper {
  id: string
  year: number
  title: string
  topic: string
  approach: string
  source: string
  minutes: number
  /** Passage paragraphs; underlined sentences are wrapped in [[46]]…[[/46]]. */
  paragraphs: string[]
  sentences: CeSentence[]
}

/** One answered sentence. ticks holds the scoring-point indexes the learner claimed. */
export interface CeAnswer {
  no: number
  text: string
  score: number
  ticks: number[]
}

/** A complete practice run, 10 points in total. */
export interface CeAttempt {
  id: string
  paperId: string
  startedAt: number
  finishedAt: number
  answers: CeAnswer[]
  score: number
  total: number
}

export const CE_FULL_SCORE = 10
