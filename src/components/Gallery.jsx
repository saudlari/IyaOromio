import { cldUrl } from '../utils/cloudinary'


const TAMANHOS = [
  'md:col-span-3 aspect-square',
  'md:col-span-3 aspect-square',
  'md:col-span-6 aspect-square md:aspect-[16/9]',
]

export default function GalleryGrid({ images, phrases = [] }) { 
  console.log(phrases)
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
      {images.flatMap((item, i) => {
        const elements = []
        const phrase = phrases[i / 3]
        if (i % 3 === 0 && phrase) {
          elements.push(
            <div key={`frase-${i}`} className="md:col-span-6 px-6 py-8 md:py-12">
              <p className="text-xl md:text-4xl font-light italic text-base-content/70 text-center leading-relaxed">
                {phrase}
              </p>
            </div>
          )
        }

        elements.push(
          <div key={item.imageUrl} className={`group overflow-hidden ${TAMANHOS[i % 3]}`}>
            <img
              src={cldUrl(item.imageUrl, { width: 1200, crop: 'limit' })}
              alt={item.caption}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>)
        return elements
      })}
    </div>
  )
}