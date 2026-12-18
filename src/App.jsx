import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import QuoteSummary from './components/QuoteSummary'
import { services } from './data/services'

const STORAGE_KEY = 'sevencode-cotizacion'

function readSavedQuote() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : []
}

function App() {
  const [quoteIds, setQuoteIds] = useState(readSavedQuote)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quoteIds))
  }, [quoteIds])

  const quoteServices = services.filter((service) => quoteIds.includes(service.id))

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
        <QuoteSummary
          services={quoteServices}
          onRemove={handleRemove}
          onClear={handleClear}
        />
      </main>
      <Footer />
    </>
  )
}

export default App
