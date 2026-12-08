const tabs = [
  { id: 'home', icon: '🏠', label: 'Home' },
  { id: 'chat', icon: '💬', label: 'Chat', badge: 6 }, //haha 67
  { id: 'cart', icon: '🛒', label: 'Cart' },
  { id: 'bell', icon: '🔔', label: 'Alerts', badge: 7 },
  { id: 'profile', icon: '👤', label: 'Me' },
]

function BottomNav({ tab, onTab, cartCount }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-10 mx-auto flex max-w-md justify-around border-t bg-white py-2">
      {tabs.map((t) => {
        const badge = t.id === 'cart' ? cartCount : t.badge
        const clickable = t.id === 'home' || t.id === 'cart'

        return (
          <button
            key={t.id}
            onClick={() => clickable && onTab(t.id)}
            className={`relative flex flex-col items-center text-xs ${
              tab === t.id ? 'font-bold text-pink-600' : 'opacity-50 grayscale hover:opacity-100 hover:grayscale-0'
            }`}
          >
            <span className="text-2xl">{t.icon}</span>
            {t.label}
            {badge > 0 && (
              <span className="absolute -right-2 -top-1 rounded-full bg-pink-600 px-1.5 text-[10px] text-white">{badge}</span>
            )}
          </button>
        )
      })}
    </nav>
  )
}

export default BottomNav
