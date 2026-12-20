import { useId } from 'react'
import styles from './ProcessStep.module.css'

function ProcessStep({ step }) {
  const titleId = useId()

  return (
    <article className={styles.step} aria-labelledby={titleId}>
      <p className={styles.number} aria-hidden="true">{step.number}</p>
      <h3 id={titleId} className={styles.title}>{step.title}</h3>
      <p className={styles.description}>{step.description}</p>
    </article>
  )
}

export default ProcessStep
