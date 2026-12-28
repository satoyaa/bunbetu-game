import { useState } from 'react'
import '@fontsource/zen-maru-gothic/700.css'
import '@fontsource/biz-udpgothic/400.css'
import LearnNotebook from '../components/learn/LearnNotebook'
import LearnTopicNav from '../components/learn/LearnTopicNav'
import { learnTopics, type LearnTopicId } from '../data/learn'
import { usePageTransition } from '../hooks/PageTransition'
import './Learn.css'

export default function Learn() {
  const { goToStart } = usePageTransition()
  const [selectedTopicId, setSelectedTopicId] = useState<LearnTopicId>()
  const topic = learnTopics.find(({ id }) => id === selectedTopicId) ?? learnTopics[0]

  return (
    <section className="learnContainer" aria-label="ごみ処理の学習">
      <div className="learnLayout">
        <LearnTopicNav
          topics={learnTopics}
          selectedTopicId={topic?.id}
          onSelectTopic={setSelectedTopicId}
          onReturn={goToStart}
        />
        <LearnNotebook topic={topic} />
      </div>
      <p className="learnVisuallyHidden" role="status">
        {selectedTopicId && topic ? `${topic.title}を表示しました。` : ''}
      </p>
    </section>
  )
}
