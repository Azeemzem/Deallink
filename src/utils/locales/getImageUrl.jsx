const BASE_IMAGE_URL = import.meta.env.VITE_API_STORAGE_URL

export const getImageUrl = (path) => {
  if (!path) return ''
  return `${BASE_IMAGE_URL}${path}`
}
