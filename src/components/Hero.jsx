import { useId } from 'react'
import styles from './Hero.module.css'

function Hero() {
  const titleId = useId()

  return (
    <section id="inicio" className={styles.hero} aria-labelledby={titleId}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Servicios tecnológicos para tu negocio</p>
        <h1 id={titleId} className={styles.title}>
          Tu negocio, en línea y <span>bajo control.</span>
        </h1>
        <p className={styles.description}>
          Creamos páginas web, landing pages y sistemas a medida, y producimos la
          fotografía y edición que tu marca necesita para verse profesional.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#contacto">Quiero mi página</a>
          <a className={styles.secondary} href="#servicios">Ver servicios</a>
        </div>
      </div>
      <div className={styles.code} aria-hidden="true">
        <div className={styles.codeHeader}>
          <span className={styles.dots}>● ● ●</span>
          <span>sevencode.js</span>
        </div>
        <pre><code>{`const proyecto = {
  cliente: "Tu negocio",
  web: "responsive",
  fotos: "profesionales",
  control: true
};

sevencode.lanzar(proyecto);`}</code></pre>
      </div>
    </section>
  )
}

export default Hero
