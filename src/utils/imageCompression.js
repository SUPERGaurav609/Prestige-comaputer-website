/**
 * Resize and compress a raster image file in the browser (ideal for profile avatars).
 * Returns { file, previewUrl }.
 */
export async function compressAvatarFile(
  file,
  { maxWidth = 400, maxHeight = 400, quality = 0.8 } = {},
) {
  if (!file || !file.type?.startsWith('image/')) {
    return { file, previewUrl: '' }
  }

  const readAsDataUrl = (blob) =>
    new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (ev) => resolve(typeof ev.target?.result === 'string' ? ev.target.result : '')
      reader.onerror = () => resolve('')
      reader.readAsDataURL(blob)
    })

  if (file.type === 'image/svg+xml') {
    return { file, previewUrl: await readAsDataUrl(file) }
  }

  try {
    const objectUrl = URL.createObjectURL(file)
    const img = await new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = () => resolve(image)
      image.onerror = reject
      image.src = objectUrl
    })
    URL.revokeObjectURL(objectUrl)

    const srcW = img.naturalWidth || img.width
    const srcH = img.naturalHeight || img.height
    if (!srcW || !srcH) {
      return { file, previewUrl: await readAsDataUrl(file) }
    }

    const scale = Math.min(1, maxWidth / srcW, maxHeight / srcH)
    const targetW = Math.max(1, Math.round(srcW * scale))
    const targetH = Math.max(1, Math.round(srcH * scale))

    const canvas = document.createElement('canvas')
    canvas.width = targetW
    canvas.height = targetH
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      return { file, previewUrl: await readAsDataUrl(file) }
    }

    ctx.drawImage(img, 0, 0, targetW, targetH)

    const encode = (mime) =>
      new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), mime, quality)
      })

    let blob = await encode('image/webp')
    let outMime = 'image/webp'
    let ext = 'webp'

    if (!blob || blob.type !== 'image/webp') {
      blob = await encode('image/jpeg')
      outMime = 'image/jpeg'
      ext = 'jpg'
    }

    if (blob && blob.size > 0 && blob.size < file.size) {
      const baseName = (file.name || 'avatar').replace(/\.[^.]+$/, '')
      const compressedFile = new File([blob], `${baseName}.${ext}`, {
        type: outMime,
        lastModified: Date.now(),
      })
      return {
        file: compressedFile,
        previewUrl: await readAsDataUrl(compressedFile),
      }
    }
  } catch {
    // Fall back to original file below
  }

  return { file, previewUrl: await readAsDataUrl(file) }
}
