function Toast({ message }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center">
      <div className="rounded-2xl bg-black/80 px-6 py-4 text-center text-white">
        <p className="text-3xl">✅</p>
        <p className="mt-1 text-sm font-semibold">{message}</p>
      </div>
    </div>
  )
}

export default Toast
