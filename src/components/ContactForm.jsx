import { useId, useState } from 'react'
import styles from './ContactForm.module.css'

function ContactForm({ services }) {
  const nameId = useId()
  const contactId = useId()
  const serviceId = useId()
  const messageId = useId()

  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [service, setService] = useState(services[0]?.id ?? '')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
    setName('')
    setContact('')
    setMessage('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor={nameId}>Nombre</label>
        <input
          id={nameId}
          type="text"
          placeholder="Tu nombre"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor={contactId}>Correo o WhatsApp</label>
        <input
          id={contactId}
          type="text"
          placeholder="nombre@correo.com"
          autoComplete="email"
          required
          value={contact}
          onChange={(event) => setContact(event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor={serviceId}>Servicio</label>
        <select
          id={serviceId}
          value={service}
          onChange={(event) => setService(event.target.value)}
        >
          {services.map((item) => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor={messageId}>Mensaje</label>
        <textarea
          id={messageId}
          rows="4"
          placeholder="Cuéntanos sobre tu negocio"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      <button type="submit" className={styles.submit}>Enviar mensaje</button>

      <p className={styles.status} aria-live="polite">
        {sent && '¡Gracias! Te escribiremos pronto con tu propuesta.'}
      </p>
    </form>
  )
}

export default ContactForm
