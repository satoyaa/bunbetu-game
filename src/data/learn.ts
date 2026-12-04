import lessonData from './learn.json'

export type LearnTopicId = string

export type LearnExplanation = {
  id: string
  heading: string
  body: string
  image?: { src: string; alt: string }
}

export type LearnTopic = {
  id: LearnTopicId
  title: string
  question?: string
  explanations: readonly LearnExplanation[]
}

const lessonImages = import.meta.glob<string>(
  [
    '../assets/images/guide/*',
    '../assets/images/waste/*',
    '../assets/images/learn/*',
  ],
  { eager: true, query: '?url', import: 'default' },
)

const topics: readonly LearnTopic[] = lessonData

export const learnTopics = topics.map((topic) => ({
  ...topic,
  explanations: topic.explanations.map((explanation): LearnExplanation => {
    const { image, ...text } = explanation
    if (!image) return text

    const src = lessonImages[`../assets/${image.src}`]
    if (!src) {
      if (import.meta.env.DEV) console.warn(`Learn image asset was not found: ${image.src}`)
      return text
    }

    return { ...text, image: { src, alt: image.alt } }
  }),
}))
