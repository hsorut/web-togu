export const IMAGE_TYPES = 'image/jpeg,image/png,image/webp';

export async function prepareImage(file, { width, height, crop = false }) {
  if (!IMAGE_TYPES.split(',').includes(file.type) || file.size > 8 * 1024 * 1024) {
    throw new Error('En fazla 8 MB boyutunda bir JPG, PNG veya WebP seç.');
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    const fit = crop ? Math.max : Math.min;
    const scale = fit(width / bitmap.width, height / bitmap.height);
    const scaledWidth = Math.max(1, Math.round(bitmap.width * scale));
    const scaledHeight = Math.max(1, Math.round(bitmap.height * scale));
    canvas.width = crop ? width : scaledWidth;
    canvas.height = crop ? height : scaledHeight;
    const context = canvas.getContext('2d', { alpha: !crop });
    context.drawImage(bitmap, (canvas.width - scaledWidth) / 2, (canvas.height - scaledHeight) / 2,
      scaledWidth, scaledHeight);
    const image = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (image) return image;
  } catch {
    throw new Error('Bu görsel açılamadı. Başka bir görsel seç.');
  } finally {
    bitmap?.close();
  }
  throw new Error('Görsel hazırlanamadı.');
}
