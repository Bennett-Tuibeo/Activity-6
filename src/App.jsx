import { useState, useMemo } from 'react'
import { products } from './data/products'
import Home from './components/Home'
import LoadingScreen from './components/LoadingScreen'
import CartView from './components/CartView'
import BottomNav from './components/BottomNav'
import Toast from './components/Toast'
import ProductPage from './components/ProductPage'

function App() {
  const [started, setStarted] = useState(false)
  const [tab, setTab] = useState('home')
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('New')
  const [cart, setCart] = useState([])
  const [toast, setToast] = useState('')
  const [selected, setSelected] = useState(null)

  // useMemo: only sort and filter again when search or sortBy changes
  const visible = useMemo(() => {
    const sorted = [...products].sort((a, b) => {
      if (sortBy === 'Price Ascending') return a.price - b.price
      if (sortBy === 'Price Descending') return b.price - a.price
      if (sortBy === 'Rating') return b.rating - a.rating
      return b.added - a.added
    })

    return sorted.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
  }, [search, sortBy])

  const addToCart = (product, variant, qty) => {
    const key = product.id + '-' + variant
    const found = cart.find((item) => item.key === key)

    if (found) {
      setCart(cart.map((item) => (item.key === key ? { ...item, qty: item.qty + qty } : item)))
    } else {
      const image = product.images && product.images[variant]
      setCart([...cart, { key, name: product.name, emoji: product.emoji, image, price: product.price, variant, qty, checked: true }])
    }

    setSelected(null)
    setToast(product.name + ' added to cart')
    setTimeout(() => setToast(''), 2000)
  }

  const toggleItem = (key) => setCart(cart.map((item) => (item.key === key ? { ...item, checked: !item.checked } : item)))
  const toggleAll = (checked) => setCart(cart.map((item) => ({ ...item, checked })))
  const removeItem = (key) => setCart(cart.filter((item) => item.key !== key))

  let cartCount = 0
  for (const item of cart) {
    cartCount = cartCount + item.qty
  }

  if (!started) return <LoadingScreen onStart={() => setStarted(true)} />

  return (
      <div className="mx-auto min-h-screen max-w-md bg-gray-100 pb-40">
        {selected && <ProductPage product={selected} onBack={() => setSelected(null)} onAdd={addToCart} />}

        {!selected && tab === 'home' && (
            <Home products={visible} search={search} onSearch={setSearch} sortBy={sortBy} onSort={setSortBy} onOpen={setSelected} />
        )}

        {!selected && tab === 'cart' && <CartView cart={cart} onToggle={toggleItem} onToggleAll={toggleAll} onRemove={removeItem} />}

        {toast && <Toast message={toast} />}

        <BottomNav tab={tab} onTab={setTab} cartCount={cartCount} />
      </div>
  )
}

export default App
