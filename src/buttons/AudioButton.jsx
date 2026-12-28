import { useRef, useState } from 'react'

function AudioWave({ tocando }) {
  const alturas = [8, 16, 11, 20, 13]

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6"
      fill="currentColor"
      aria-hidden="true"
    >
      {alturas.map((altura, i) => (
        <rect
          key={i}
          x={2 + i * 4.5}
          y={(24 - altura) / 2}
          width="2.5"
          height={altura}
          rx="1.25"
        >
          {tocando && (
            <>
              <animate
                attributeName="height"
                values={`${altura * 0.3};${altura};${altura * 0.5};${altura * 0.3}`}
                dur={`${0.55 + i * 0.12}s`}
                repeatCount="indefinite"
              />

              <animate
                attributeName="y"
                values={`${12 - altura * 0.15};${(24 - altura) / 2};${12 - altura * 0.25};${12 - altura * 0.15}`}
                dur={`${0.55 + i * 0.12}s`}
                repeatCount="indefinite"
              />
            </>
          )}
        </rect>
      ))}
    </svg>
  )
}

export default function AudioButton({
  src,
  titulo = 'Escutar entrevista',
}) {
  const audioRef = useRef(null)

  const [tocando, setTocando] = useState(false)
  const [progresso, setProgresso] = useState(0)

  function alternar() {
    const audio = audioRef.current

    if (!audio || !src) return

    if (audio.paused) {
      audio.play().catch(() => {
        setTocando(false)
      })
    } else {
      audio.pause()
    }
  }

  function atualizarProgresso(e) {
    const audio = e.currentTarget
    const percentual = audio.duration
      ? (audio.currentTime / audio.duration) * 100
      : 0

    setProgresso(percentual)
  }

  function finalizar() {
    setTocando(false)
    setProgresso(0)
  }

  return (
    <div className="inline-flex flex-col">
      <button
        type="button"
        onClick={alternar}
        disabled={!src}
        aria-label={`${tocando ? 'Pausar' : 'Tocar'}: ${titulo}`}
        aria-pressed={tocando}
        className="relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary text-primary-content py-2 pl-2 pr-5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {/* Botão de play/pause */}
        <span className="grid place-items-center w-9 h-9 rounded-full bg-primary-content text-primary">
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d={
                tocando
                  ? 'M7 5h4v14H7zM13 5h4v14h-4z'
                  : 'M8 5v14l11-7z'
              }
            />
          </svg>
        </span>

        {/* Título */}
        <span className="font-semibold">
          {titulo}
        </span>

        {/* Ondas animadas */}
        <AudioWave tocando={tocando} />

        {/* Barra de progresso */}
        <span
          className="absolute bottom-0 left-0 h-1 bg-primary-content/70"
          style={{ width: `${progresso}%` }}
        />
      </button>

      {/* Áudio */}
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onTimeUpdate={atualizarProgresso}
        onEnded={finalizar}
      />
    </div>
  )
}