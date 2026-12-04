import type { LearnTopic } from '../../data/learn'
import { hiroshimaWasteSortingGuideUrl } from '../../data/resourceLinks'
import LearnExplanationRow from './LearnExplanationRow'
import './LearnNotebook.css'

type LearnNotebookProps = {
  topic?: LearnTopic
}

export default function LearnNotebook({ topic }: LearnNotebookProps) {
  return (
    <article id="learn-notebook" className="learnNotebook" aria-labelledby="learn-note-title">
      <h1 id="learn-note-title" className="learnNoteTitle">{topic?.title ?? 'ごみ処理の学習'}</h1>
      {topic?.question && <h2 className="learnQuestion">{topic.question}</h2>}
      {topic?.explanations.length ? (
        <ul className="learnExplanationList" role="list">
          {topic.explanations.map((explanation) => (
            <LearnExplanationRow
              key={explanation.id}
              explanation={explanation}
              headingLevel={topic.question ? 3 : 2}
            />
          ))}
        </ul>
      ) : (
        <p className="learnPending">
          {topic ? 'このテーマの教材は準備中です。' : '教材は準備中です。'}
        </p>
      )}
      <footer className="learnNoteFooter">
        <a className="learnAction" href={hiroshimaWasteSortingGuideUrl}>
          広島市のごみ分別を見る <span className="learnChevron" aria-hidden="true" />
        </a>
      </footer>
    </article>
  )
}
