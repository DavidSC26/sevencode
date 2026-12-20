import styles from './ServiceCard.module.css'

function ServiceCard({ service, isAdded, onToggle }) {
  return (
    <article className={styles.card}>
      <span className={styles.category}>{service.category}</span>
      <h3 className={styles.title}>{service.name}</h3>
      <p className={styles.description}>{service.description}</p>
      <button
        type="button"
        className={`${styles.button} ${isAdded ? styles.added : ''}`}
        aria-label={`${isAdded ? 'Quitar' : 'Agregar'} ${service.name} ${isAdded ? 'de' : 'a'} mi cotización`}
        onClick={() => onToggle(service.id)}
      >
        {isAdded ? '✓ Agregado · Quitar' : 'Agregar a mi cotización'}
      </button>
    </article>
  )
}

export default ServiceCard
