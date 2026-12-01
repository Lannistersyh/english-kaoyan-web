import { useMemo, useState } from 'react'
import { examDensityArticles } from '../data'
import { PracticeSession } from '../components/practice/PracticeSession'
import { StudyCollection } from '../components/ui/StudyCollection'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS, type Progress } from '../types'
import { maxScore } from '../utils/scoring'

export default function ExamDensity() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [progress, setProgress] = useLocalStorage<Progress>(STORAGE_KEYS.progress, {})
  const readAt = useMemo(() => {
    const map: Record<string, number> = {}
    for (const [id, record] of Object.entries(progress)) if (record.readAt) map[id] = record.readAt
    return map
  }, [progress])

  /* Opening a passage records the first-read timestamp for this account. */
  const openArticle = (id: string) => {
    const article = examDensityArticles.find(q => q.id === id)
    setProgress(current => {
      const prev = current[id]
      if (prev?.readAt) return current
      const now = Date.now()
      return {
        ...current,
        [id]: prev
          ? { ...prev, readAt: now }
          : { attempts: 0, bestScore: 0, total: maxScore(article?.items ?? []), lastAt: now, completed: false, readAt: now },
      }
    })
    setActiveId(id)
  }

  /* Undo an accidental read marker without touching practice results. */
  const markUnread = (id: string) => {
    setProgress(current => {
      const prev = current[id]
      if (!prev?.readAt) return current
      const next = { ...prev }
      delete next.readAt
      return { ...current, [id]: next }
    })
  }

  const active = examDensityArticles.find(q => q.id === activeId)
  if (active) {
    const related = examDensityArticles.filter(q => q.id !== active.id).slice(0, 5)
    return <PracticeSession question={active} onExit={() => setActiveId(null)} related={related} onOpenRelated={openArticle} />
  }

  return (
    <div className="study-page">
      <h1 className="page-title">Advanced Reading</h1>
      <p className="page-sub">Ten passages built to the length and syntactic density of the English I reading section: about 500 words each, five questions, heavy subordination. Target six minutes per passage.</p>
      <StudyCollection questions={examDensityArticles} onOpen={openArticle} readAt={readAt} onMarkUnread={markUnread} />
    </div>
  )
}
