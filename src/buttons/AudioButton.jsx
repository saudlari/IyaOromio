import { useRef, useState } from 'react'

export default function AudioButton({ src, titulo = 'Escutar entrevista' }) {
  const audioRef = useRef(null)
  const [tocando, setTocando] = useState(false)
  const [progresso, setProgresso] = useState(0)

  function alternar() {
    const audio = audioRef.current
    if (audio.paused) audio.play().catch(() => setTocando(false))
    else audio.pause()
  }

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={`${tocando ? 'Pausar' : 'Tocar'}: ${titulo}`}
      className="relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary text-primary-content py-2 pl-2 pr-5 cursor-pointer"
    >
      {/* play / pause */}
      <span className="grid place-items-center w-9 h-9 rounded-full bg-primary-content text-primary">
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
          <path d={tocando ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z'} />
        </svg>
      </span>

      <span className="font-semibold">{titulo}</span>

      {/* ícone de som */}
      <svg viewBox="0 0 24 24" className={`w-5 h-5 ${tocando ? 'animate-pulse' : ''}`}
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" />
      </svg>

      {/* barra de progresso */}
      <span className="absolute bottom-0 left-0 h-1 bg-primary-content/70" style={{ width: `${progresso}%` }} />

      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onTimeUpdate={(e) => {
          const { currentTime, duration } = e.currentTarget
          setProgresso(duration ? (currentTime / duration) * 100 : 0)
        }}
      />
    </button>
  )
}