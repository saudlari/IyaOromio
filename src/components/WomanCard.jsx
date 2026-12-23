import SeeFactsheetButton from '../buttons/SeeFactsheetButton'
import { cldUrl } from '../utils/cloudinary'

export default function WomanCard({ woman }) {
  if (!woman) return null

  const imageUrl = woman.imageUrl
    ? cldUrl(woman.imageUrl, { width: 640, height: 480 })
    : null

  return (
    <article className="group w-full max-w-sm bg-base-100 border-2 border-primary/40 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-2xl">
      <figure className="relative overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={woman.name}
            className="w-full h-72 object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-72 bg-base-300" aria-hidden />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-base-100 to-transparent" />
      </figure>

      <div className="flex flex-col items-center gap-3 px-6 pb-7 pt-4 text-center">
        <h2 className="font-display text-2xl font-bold leading-tight text-base-content">
          {woman.name}
        </h2>
        <p className="text-sm leading-relaxed text-base-content/85 line-clamp-3">
          {woman.shortDescription}
        </p>
        <div className="pt-1">
          <SeeFactsheetButton to={`/women/${woman.id}`} className="mt-0" />
        </div>
      </div>
    </article>
  )
}
