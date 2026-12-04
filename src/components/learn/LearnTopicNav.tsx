import type { LearnTopic, LearnTopicId } from '../../data/learn'
import './LearnTopicNav.css'

type LearnTopicNavProps = {
  topics: readonly Pick<LearnTopic, 'id' | 'title'>[]
  selectedTopicId?: LearnTopicId
  onSelectTopic: (id: LearnTopicId) => void
  onReturn: () => void
}

export default function LearnTopicNav({
  topics,
  selectedTopicId,
  onSelectTopic,
  onReturn,
}: LearnTopicNavProps) {
  return (
    <nav className="learnTopicNav" aria-label="調べること">
      <p className="learnTopicNavTitle">調べること</p>
      <ul className="learnTopicList">
        {topics.map(({ id, title }) => (
          <li key={id}>
            <button
              type="button"
              className="learnTopicButton"
              aria-pressed={id === selectedTopicId}
              aria-controls="learn-notebook"
              onClick={() => onSelectTopic(id)}
            >
              {title}
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="learnAction learnReturn" onClick={onReturn}>
        <span aria-hidden="true">←</span> ゲームに戻る
      </button>
    </nav>
  )
}
