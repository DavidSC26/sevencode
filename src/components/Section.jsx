import { useId } from 'react'
import styles from './Section.module.css'

function Section({ id, title, description, children }) {
  const titleId = useId()

  return (
    <section id={id} className={styles.section} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
      {children}
    </section>
  )
}

export default Section
