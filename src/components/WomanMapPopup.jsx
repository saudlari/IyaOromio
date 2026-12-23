import SeeFactsheetButton from '../buttons/SeeFactsheetButton'
import { cldUrl } from '../utils/cloudinary'

export default function WomanMapPopup({ woman }) {
  if (!woman) return null

  const imageUrl = woman.imageUrl
    ? cldUrl(woman.imageUrl, { width: 320, height: 160 })
    : null

  return (
    <div className="space-y-2 max-w-xs bg-white text-neutral-800 rounded p-1">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={woman.name}
          className="w-full h-32 object-cover rounded-md mb-2"
        />
      ) : (
        <div className="w-full h-32 rounded-md mb-2 bg-neutral-200" aria-hidden />
      )}
      <h3 className="font-semibold">{woman.name}</h3>
      <p className="text-sm">{woman.shortDescription}</p>
      <SeeFactsheetButton to={`/women/${woman.id}`} />
    </div>
  )
}
