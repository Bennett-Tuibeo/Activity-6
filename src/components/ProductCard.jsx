function ProductCard({ product, onAdd }) {
  const { name, emoji, price, rating, stock } = product
  const picture = product.images && product.images[product.variants[0]]

  return (
    <div className="rounded-xl bg-white p-3 shadow-sm">
      <div className="flex h-28 items-center justify-center overflow-hidden rounded-lg bg-pink-50 text-6xl">
        {picture ? <img src={picture} className="h-full w-full object-contain" /> : emoji}
      </div>
      <h3 className="mt-2 truncate text-sm font-semibold">{name}</h3>
      <p className="font-bold text-pink-600">₱{price}</p>
      <p className="text-xs text-gray-500">⭐ {rating} · {stock} left</p>
      <button
        onClick={() => onAdd(product, product.variants[0], 1)}
        className="mt-2 w-full rounded-lg bg-pink-500 py-1.5 text-sm font-semibold text-white hover:bg-pink-600"
      >
        Add To Cart
      </button>
    </div>
  )
}

export default ProductCard
