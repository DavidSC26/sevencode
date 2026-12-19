import styles from './PlanCard.module.css'

function PlanCard({ plan }) {
  const className = plan.featured ? `${styles.plan} ${styles.featured}` : styles.plan

  return (
    <article className={className}>
      {plan.featured && <p className={styles.badge}>Más elegido</p>}
      <h3 className={styles.name}>{plan.name}</h3>
      <p className={styles.price}>{plan.price}</p>
      <ul className={styles.features}>
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <a
        className={plan.featured ? styles.primary : styles.secondary}
        href="#contacto"
        aria-label={`${plan.cta}: ${plan.name}`}
      >
        {plan.cta}
      </a>
    </article>
  )
}

export default PlanCard
