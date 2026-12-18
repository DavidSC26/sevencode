import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.logo}>
        Seven<span className={styles.accent}>Code</span>
      </p>
      <p>© 2026 SevenCode. Todos los derechos reservados.</p>
    </footer>
  )
}

export default Footer
