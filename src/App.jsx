import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Section from './components/Section'
import CategoryFilter from './components/CategoryFilter'
import ServiceCard from './components/ServiceCard'
import QuoteSummary from './components/QuoteSummary'
import ProcessStep from './components/ProcessStep'
import PlanCard from './components/PlanCard'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import { services } from './data/services'
import { plans } from './data/plans'
import { steps } from './data/steps'
import styles from './App.module.css'

const STORAGE_KEY = 'sevencode-cotizacion'
const categories = ['Todo', 'Web', 'Sistemas', 'Foto y edición']

function readSavedQuote() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : []
}

function App() {
  const [quoteIds, setQuoteIds] = useState(readSavedQuote)
  const [selectedCategory, setSelectedCategory] = useState('Todo')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quoteIds))
  }, [quoteIds])

  const visibleServices = selectedCategory === 'Todo'
    ? services
    : services.filter((service) => service.category === selectedCategory)
  const quoteServices = services.filter((service) => quoteIds.includes(service.id))

  function handleToggle(serviceId) {
    setQuoteIds(quoteIds.includes(serviceId)
      ? quoteIds.filter((id) => id !== serviceId)
      : [...quoteIds, serviceId])
  }

  function handleRemove(serviceId) {
    setQuoteIds(quoteIds.filter((id) => id !== serviceId))
  }

  function handleClear() {
    setQuoteIds([])
  }

  return (
    <>
      <Header quoteCount={quoteIds.length} />
      <main>
        <Hero />
        <Section id="servicios" title="Servicios" description="Todo lo que tu marca necesita para presentarse, vender y organizarse, en un solo lugar.">
          <CategoryFilter categories={categories} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
          <div className={styles.grid}>
            {visibleServices.map((service) => (
              <ServiceCard key={service.id} service={service} isAdded={quoteIds.includes(service.id)} onToggle={handleToggle} />
            ))}
          </div>
        </Section>
        <Section id="cotizacion" title="Mi cotización" description="Revisa los servicios que elegiste antes de pedir tu propuesta.">
          <QuoteSummary services={quoteServices} onRemove={handleRemove} onClear={handleClear} />
        </Section>
        <Section id="proceso" title="Cómo trabajamos">
          <div className={styles.steps}>
            {steps.map((step) => <ProcessStep key={step.id} step={step} />)}
          </div>
        </Section>
        <Section id="planes" title="Planes" description="Precios de referencia. Cada proyecto se cotiza según lo que necesitas.">
          <div className={styles.grid}>
            {plans.map((plan) => <PlanCard key={plan.id} plan={plan} />)}
          </div>
        </Section>
        <Section id="contacto" title="Hablemos de tu proyecto" description="Cuéntanos qué necesitas y te enviamos una propuesta sin compromiso.">
          <ContactForm services={services} />
        </Section>
      </main>
      <Footer />
    </>
  )
}

export default App
