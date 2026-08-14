export function resolveImagePayload(imageUrl: string | null | undefined): string | null {
  const trimmed = imageUrl?.trim();
  return trimmed ? trimmed : null;
}

/**
 * Local file upload for category images.
 * Left empty on purpose until the backend exposes a storage endpoint.
 */
export async function uploadLocalImage(_file: File): Promise<string> {
  void _file;
  throw new Error('La carga local de imágenes aún no está implementada.');
}
