import styles from './QuoteSummary.module.css'

function QuoteSummary({ services, onRemove, onClear }) {
  if (services.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Tu cotización está vacía</p>
        <p>Agrega los servicios que necesitas y te enviamos una propuesta.</p>
        <a className={styles.secondary} href="#servicios">Ver servicios</a>
      </div>
    )
  }

  return (
    <div className={styles.summary}>
      <ul className={styles.list}>
        {services.map((service) => (
          <li key={service.id} className={styles.item}>
            <div>
              <p className={styles.name}>{service.name}</p>
              <p className={styles.category}>{service.category}</p>
            </div>
            <button
              type="button"
              className={styles.secondary}
              aria-label={`Quitar ${service.name}`}
              onClick={() => onRemove(service.id)}
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={onClear}>
          Vaciar
        </button>
        <a className={styles.primary} href="#contacto">Pedir cotización</a>
      </div>
    </div>
  )
}

export default QuoteSummary
