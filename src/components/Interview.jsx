
import { cldUrl } from '../utils/cloudinary'

export default function Interview({ text = '', images = [] }) {
  const paragraphs = text
    .split('\n')
    .map(line => line.trim().replace(/^[_“]+/, '').trim())
    .filter(Boolean)

  if (!paragraphs.length) return null

  const validImages = images.filter(photo => photo?.imageUrl)

  const photoPositions = new Map()

  validImages.forEach((photo, index) => {
    const position = Math.floor(
      ((index + 1) * paragraphs.length) / (validImages.length + 1)
    )

    photoPositions.set(
      Math.min(position, paragraphs.length - 1),
      photo
    )
  })

  return (
    <section className="relative max-w-5xl mx-auto px-3 sm:px-8 py-12 sm:py-20">

      {/* Notebook cover / paper */}
      <div className="
        relative overflow-hidden
        bg-base-200 text-base-100
        shadow-[0_12px_45px_rgba(0,0,0,0.12)]
        rounded-sm
        border border-base-300
      ">

        {/* Paper texture and notebook lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-70"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                transparent,
                transparent 35px,
                rgba(84, 105, 130, 0.13) 36px,
                transparent 37px
              )
            `,
            backgroundPosition: '0 155px'
          }}
        />

        {/* Notebook margin */}
        <div className="
          absolute top-0 bottom-0 left-10 sm:left-20
          w-px bg-secondary/30
          pointer-events-none
        " />

        {/* Content */}
        <div className="relative z-10">

          {/* Header */}
          <header className="
            px-8 sm:px-28 pt-12 sm:pt-16 pb-10
            border-b border-dashed border-base-300
          ">

            <div className="flex justify-between items-center gap-4">
              <span className="
                font-sans text-[9px] sm:text-[10px]
                tracking-[0.2em] uppercase
                text-primary-content/50
              ">
                Caderno de memórias
              </span>

              <span className="
                font-sans text-[9px] sm:text-[10px]
                tracking-widest uppercase
                text-primary-content/50
              ">
                Arquivo · 001
              </span>
            </div>

            <div className="mt-16 sm:mt-20 mb-10">

              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-primary" />
                <span className="
                  text-primary text-[10px]
                  uppercase tracking-[0.3em]
                  font-sans
                ">
                  História oral
                </span>
              </div>

              <h2 className="
                font-display text-4xl sm:text-6xl
                leading-tight tracking-tight
                text-primary
                max-w-2xl
              ">
                Uma vida,
                <br />
                muitas histórias.
              </h2>

              <p className="
                mt-7 font-sans text-xs sm:text-sm
                text-primary-content/60
                tracking-wide
              ">
                Memória · Território · Identidade
              </p>
            </div>

            <div className="
              flex items-center gap-3
              text-primary-content/50
              font-sans text-[10px] uppercase tracking-widest
            ">
              <span className="text-primary text-lg">✳</span>
              Uma conversa sobre memória e experiência
            </div>
          </header>

          {/* Interview */}
          <div className="
            px-8 sm:px-28
            py-12 sm:py-16
          ">

            <div className="
              max-w-2xl mx-auto
              font-sans text-base sm:text-lg
              leading-[2.25]
              text-primary-content/85
            ">

              {paragraphs.map((paragraph, index) => {
                const photo = photoPositions.get(index)

                return (
                  <div key={index} className="relative">

                    <p className="
                      mb-8
                      [text-wrap:pretty]
                    ">
                      {paragraph}
                    </p>

                    {photo && (
                      <figure className="
                        relative my-12 sm:my-16
                        mx-2 sm:mx-8
                        p-3 pb-7
                        bg-[#fffdf5]
                        shadow-[2px_5px_15px_rgba(0,0,0,0.16)]
                        border border-[#e8e3d6]
                        rotate-[-1deg]
                        hover:rotate-0
                        transition-transform duration-500
                      ">

                        {/* Tape decoration */}
                        <div className="
                          absolute -top-3 left-1/2 -translate-x-1/2
                          w-16 h-7
                          bg-primary/40
                          rotate-[-3deg]
                          backdrop-blur-sm
                        " />

                        <img
                          src={cldUrl(photo.imageUrl, {
                            width: 1200,
                            crop: 'limit'
                          })}
                          alt={photo.caption || ''}
                          loading="lazy"
                          className="
                            w-full h-auto
                            object-cover
                          "
                        />

                        {photo.caption && (
                          <figcaption className="
                            mt-4 px-2
                            text-center
                            text-xs
                            text-[#66645d]
                            font-serif
                            tracking-wide
                          ">
                            {photo.caption}
                          </figcaption>
                        )}
                      </figure>
                    )}

                  </div>
                )
              })}

            </div>

            {/* Notebook annotation */}
            <div className="
              max-w-2xl mx-auto
              mt-20 pt-8
              border-t border-dashed border-base-300
            ">
              <p className="
                font-display text-xl sm:text-2xl
                text-secondary
                leading-relaxed
              ">
                Cada memória guarda um mundo.
              </p>

              <p className="
                mt-3 font-sans text-[10px]
                uppercase tracking-[0.2em]
                text-base-content/40
              ">
                Anotação à margem
              </p>
            </div>

          </div>

          {/* Footer */}
          <footer className="
            px-8 sm:px-28 py-7
            border-t border-dashed border-base-300
            flex justify-between items-center
            font-sans text-[9px] sm:text-[10px]
            uppercase tracking-[0.2em]
            text-base-content/45
          ">
            <span>Arquivo de histórias</span>
            <span>Fim da entrevista ✳</span>
          </footer>

        </div>
      </div>

      {/* Notebook shadow / bottom detail */}
      <div className="
        h-2 mx-3
        bg-base-300/40
        rounded-b-lg
      " />

    </section>
  )
}
