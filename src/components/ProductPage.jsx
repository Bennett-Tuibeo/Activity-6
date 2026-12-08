import { useState, useEffect } from 'react'

function ProductPage({ product, onBack, onAdd }) {
  const [variant, setVariant] = useState(product.variants[0])
  const [qty, setQty] = useState(1)
  const picture = product.images && product.images[variant]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-white pb-6">
      <button onClick={onBack} className="m-3 h-10 w-10 rounded-full bg-gray-900 text-xl text-white">‹</button>

      <div className="mx-4 flex h-64 items-center justify-center overflow-hidden rounded-xl bg-pink-50 text-9xl">
        {picture ? <img src={picture} className="h-full w-full object-contain" /> : product.emoji}
      </div>

      <div className="p-4">
        <h2 className="text-xl font-bold">{product.name}</h2>
        <p className="text-2xl font-bold text-pink-600">₱{product.price}</p>
        <p className="text-sm text-gray-500">⭐ {product.rating} · {product.stock} left</p>

        <h4 className="mt-4 font-semibold">Variant</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.variants.map((v) => (
            <button
              key={v}
              onClick={() => setVariant(v)}
              className={`rounded-lg border px-4 py-2 text-sm ${
                variant === v ? 'border-pink-500 bg-pink-50 text-pink-600' : 'border-gray-300'
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <h4 className="font-semibold">Quantity</h4>
          <div className="flex items-center gap-4">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-8 w-8 rounded-full border text-lg">−</button>
            <span className="w-6 text-center">{qty}</span>
            <button
              onClick={() => setQty(Math.min(product.stock, qty + 1))}
              disabled={qty === product.stock}
              className="h-8 w-8 rounded-full border text-lg disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>

        <button
          onClick={() => onAdd(product, variant, qty)}
          className="mt-5 w-full rounded-full bg-pink-500 py-3 font-bold text-white hover:bg-pink-600"
        >
          Add To Cart · ₱{product.price * qty}
        </button>
      </div>
    </div>
  )
}

export default ProductPage
