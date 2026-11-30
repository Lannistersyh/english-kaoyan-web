import { STORAGE_KEYS } from '../../types'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { cePapers } from './content'
import type { CeAttempt } from './types'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'

/* Dashboard card that surfaces C-E progress and links into the Part C paper list. */
export function CeDashboardCard({ onOpen }: { onOpen: () => void }) {
  const [attempts] = useLocalStorage<CeAttempt[]>(STORAGE_KEYS.ceAttempts, [])
  const average = attempts.length ? attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length : 0
  const recent = attempts.length ? [...attempts].sort((a, b) => b.startedAt - a.startedAt)[0] : null
  const done = new Set(attempts.map((a) => a.paperId)).size

  return (
    <Card title="Part C · English-to-Chinese (10 pts)" className="study-section">
      <div className="ce-dash">
        <div>
          <div className="stat-card__num">{attempts.length ? average.toFixed(1) : '—'}</div>
          <div className="stat-card__label">Average / 10</div>
        </div>
        <div>
          <div className="stat-card__num">{done} / {cePapers.length}</div>
          <div className="stat-card__label">Papers practised</div>
        </div>
        <div>
          <div className="stat-card__num">{recent ? recent.score : '—'}</div>
          <div className="stat-card__label">Latest score</div>
        </div>
        <Button variant="primary" onClick={onOpen}>{recent ? 'Continue practising' : 'Start the first paper'}</Button>
      </div>
      <p className="muted small" style={{ marginBottom: 0 }}>
        Target 7–7.5: cover at least four scoring points per sentence and make the Chinese read naturally. Tick the
        scoring points after each run — weak sentences are collected on the paper list.
      </p>
    </Card>
  )
}
