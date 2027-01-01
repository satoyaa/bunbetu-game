import type { LearnExplanation } from '../../data/learn'
import './LearnExplanationRow.css'

type LearnExplanationRowProps = {
  explanation: LearnExplanation
  headingLevel: 2 | 3
}

export default function LearnExplanationRow({
  explanation,
  headingLevel,
}: LearnExplanationRowProps) {
  const { heading, body, image } = explanation
  const Heading = headingLevel === 3 ? 'h3' : 'h2'

  return (
    <li className={image ? 'learnExplanation learnExplanationWithImage' : 'learnExplanation'}>
      {image && <img className="learnExplanationImage" src={image.src} alt={image.alt} />}
      <div className="learnExplanationText">
        <Heading className="learnExplanationHeading"><span>{heading}</span></Heading>
        <p>{body}</p>
      </div>
    </li>
  )
}
