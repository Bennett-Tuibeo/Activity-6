function LoadingScreen({ onStart }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-linear-to-br from-pink-500 via-fuchsia-500 to-orange-400">
      <h1 className="animate-pulse text-5xl font-extrabold text-white">Lazada</h1>
      <button onClick={onStart} className="rounded-full bg-white px-10 py-3 font-bold text-pink-600 hover:scale-105">
        Start App
      </button>
    </div>
  )
}

export default LoadingScreen
