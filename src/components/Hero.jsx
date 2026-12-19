import styles from './Hero.module.css'

function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.content}>
        <p className={styles.eyebrow}>Soluciones digitales para tu negocio</p>
        <h1 id="hero-title" className={styles.title}>
          Convertimos tus ideas en <span>soluciones digitales.</span>
        </h1>
        <p className={styles.description}>
          Desarrollo web, sistemas, fotografía y edición para impulsar tu marca
          y hacer crecer tu negocio.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#servicios">Ver servicios</a>
          <a className={styles.secondary} href="#contacto">Cotiza tu proyecto</a>
        </div>
      </div>
      <div className={styles.code} aria-hidden="true">
        <div className={styles.codeHeader}>
          <span className={styles.dots}>● ● ●</span>
          <span>sevencode.js</span>
        </div>
        <pre><code>{`const proyecto = {
  idea: 'tu negocio',
  servicios: ['web', 'sistemas'],
  resultado: 'crecimiento'
}

// Tu idea, hecha realidad.
SevenCode.crear(proyecto)`}</code></pre>
      </div>
    </section>
  )
}

export default Hero
