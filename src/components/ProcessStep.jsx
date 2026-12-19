import styles from './ProcessStep.module.css'

function ProcessStep({ step }) {
  return (
    <article className={styles.step}>
      <p className={styles.number}>{step.number}</p>
      <h3 className={styles.title}>{step.title}</h3>
      <p className={styles.description}>{step.description}</p>
    </article>
  )
}

export default ProcessStep
