const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME

export function cldUrl(publicId, { width, height, crop = 'fill' } = {}) {
  if (!publicId) return null
  if (publicId.startsWith('http')) return publicId 

  const transforms = [
    'f_auto',
    'q_auto:eco',
    width && `w_${width}`,
    height && `h_${height}`,
    (width || height) && `c_${crop}`,
  ].filter(Boolean).join(',')

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms}/${publicId}`
}

export function cldAudioUrl(publicId) {
  if (!publicId) return null
  if (publicId.startsWith('http')) return publicId

  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${publicId}`
}