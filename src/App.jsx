import { useState } from 'react'
import { products } from './data/products'
import Home from './components/Home'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [started, setStarted] = useState(false)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('New')

  const sorted = [...products].sort((a, b) => {
    if (sortBy === 'Price Ascending') return a.price - b.price
    if (sortBy === 'Price Descending') return b.price - a.price
    if (sortBy === 'Rating') return b.rating - a.rating
    return b.added - a.added
  })

  const visible = sorted.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))

  if (!started) return <LoadingScreen onStart={() => setStarted(true)} />

  return (
      <div className="mx-auto min-h-screen max-w-md bg-gray-100">
        <Home products={visible} search={search} onSearch={setSearch} sortBy={sortBy} onSort={setSortBy} />
      </div>
  )
}

export default App
