import styles from './Header.module.css'

function Header({ quoteCount }) {
  return (
    <header className={styles.header}>
      <a className={styles.logo} href="#inicio">
        Seven<span className={styles.accent}>Code</span>
      </a>
      <nav className={styles.nav} aria-label="Principal">
        <a href="#servicios">Servicios</a>
        <a href="#proceso">Cómo trabajamos</a>
        <a href="#planes">Planes</a>
        <a className={styles.quote} href="#cotizacion">
          Mi cotización{' '}
          <span className={styles.counter} aria-live="polite">{quoteCount}</span>
        </a>
        <a className={styles.cta} href="#contacto">Cotiza tu proyecto</a>
      </nav>
    </header>
  )
}

export default Header
