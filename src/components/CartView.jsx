function CartView({ cart, onToggle, onToggleAll, onRemove }) {
  let total = 0
  let allChecked = cart.length > 0

  for (const item of cart) {
    if (item.checked) {
      total = total + item.price * item.qty
    } else {
      allChecked = false
    }
  }

  if (cart.length === 0) {
    return <p className="p-10 text-center text-gray-500">Your cart is empty. Add something from Home.</p>
  }

  return (
    <div className="space-y-3 p-4">
      {cart.map((item) => (
        <div key={item.key} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
          <input type="checkbox" checked={item.checked} onChange={() => onToggle(item.key)} className="h-5 w-5 accent-pink-500" />
          <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg bg-pink-50 text-3xl">
            {item.image ? <img src={item.image} className="h-full w-full object-contain" /> : item.emoji}
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">{item.name}</p>
            <p className="text-xs text-gray-500">{item.variant} · x{item.qty}</p>
            <p className="font-bold text-pink-600">₱{item.price * item.qty}</p>
          </div>
          <button onClick={() => onRemove(item.key)} className="text-xl">🗑️</button>
        </div>
      ))}

      <div className="fixed bottom-16 left-0 right-0 mx-auto flex max-w-md items-center justify-between border-t bg-white px-4 py-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={allChecked} onChange={() => onToggleAll(!allChecked)} className="h-5 w-5 accent-pink-500" />
          All
        </label>
        <p className="font-bold">Total: <span className="text-pink-600">₱{total}</span></p>
      </div>
    </div>
  )
}

export default CartView
