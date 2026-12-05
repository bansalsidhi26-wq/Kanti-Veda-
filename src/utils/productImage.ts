/**
 * Shared product image utilities for permanent URL normalization,
 * safe rendering (without double-encoding Firebase Storage URLs),
 * validation against temporary blob/data URIs, and client-side WebP optimization.
 */

const UNSAFE_SCHEME_PATTERN = /^(javascript|vbscript|file):/i;
const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export const MAX_PRODUCT_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB permanent storage limit
const MAX_INPUT_IMAGE_BYTES = 15 * 1024 * 1024; // 15 MB pre-compression limit

/**
 * Normalizes a product image URL/path before saving to Firestore or Express DB.
 * - Trims whitespace
 * - Normalizes relative project paths (`Images/Foo.png`, `public/Images/Foo.png`,
 *   `uploads/bar.webp`, `images/Foo.png`) to root-relative `/Images/...` or `/uploads/...`
 * - Leaves valid `https://` / `http://` URLs intact without mutating query tokens
 */
export function normalizeProductImageUrl(raw?: string | null): string {
  if (!raw || typeof raw !== 'string') return '';
  let trimmed = raw.trim();
  if (!trimmed) return '';

  if (UNSAFE_SCHEME_PATTERN.test(trimmed)) {
    return '';
  }

  // Keep full http(s) URLs (such as Firebase Storage download URLs) untouched
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  // Reject temporary or inline URIs from normalization into permanent paths
  if (/^(blob|data):/i.test(trimmed)) {
    return trimmed;
  }

  // Normalize Windows backslashes and accidental leading ./ or public/
  trimmed = trimmed.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/?public\//i, '/');

  // Normalize casing of standard public image directories
  if (/^\/?images\//i.test(trimmed)) {
    trimmed = trimmed.replace(/^\/?images\//i, '/Images/');
  } else if (/^\/?uploads\//i.test(trimmed)) {
    trimmed = trimmed.replace(/^\/?uploads\//i, '/uploads/');
  } else if (/^\/?assets\//i.test(trimmed)) {
    trimmed = trimmed.replace(/^\/?assets\//i, '/assets/');
  } else if (!trimmed.startsWith('/')) {
    trimmed = `/${trimmed}`;
  }

  return trimmed;
}

/**
 * Returns true only if the URL points to permanent, deployable storage
 * (HTTPS/HTTP remote URL such as Firebase Storage, or root-relative public asset path).
 * Explicitly rejects temporary `blob:` URLs, raw `data:` URIs, and unsafe schemes.
 */
export function isPermanentImageUrl(raw?: string | null): boolean {
  const normalized = normalizeProductImageUrl(raw);
  if (!normalized || normalized.length > 2048) return false;
  if (/^(blob|data|javascript|vbscript|file):/i.test(normalized)) return false;

  if (/^https?:\/\//i.test(normalized)) {
    try {
      const parsed = new URL(normalized);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  // Root-relative static public asset paths served by Vite / Express / Firebase Hosting
  return normalized.startsWith('/') && !normalized.startsWith('//') && !normalized.includes('..');
}

/**
 * Builds a browser-safe `<img src>` URL without double-encoding already-encoded
 * Firebase Storage URLs (`%2F`, `%20`, `?alt=media&token=...`).
 */
export function buildSafeImageSrc(raw?: string | null): string {
  const normalized = normalizeProductImageUrl(raw);
  if (!normalized) return '';
  if (UNSAFE_SCHEME_PATTERN.test(normalized)) return '';
  if (/^data:image\/svg/i.test(normalized) || /^data:text\//i.test(normalized)) return '';

  // For remote http(s) URLs (including Firebase Storage URLs with %2F and auth tokens),
  // preserve existing percent-encoding and only encode literal spaces if present.
  if (/^https?:\/\//i.test(normalized)) {
    return normalized.replace(/ /g, '%20');
  }

  // Allow safe raster data/blob previews strictly for transient UI previews if ever passed
  if (/^(blob:|data:image\/(jpeg|jpg|png|webp|gif);base64,)/i.test(normalized)) {
    return normalized;
  }

  // For local static paths like `/Images/Prawal Panchamrit(Moti Yukta).webp`,
  // encode each path segment idempotently (avoiding %2520 double-encoding).
  const [pathname, query] = normalized.split('?');
  const encodedPath = pathname
    .split('/')
    .map((segment) => {
      if (!segment) return '';
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join('/');

  return query ? `${encodedPath}?${query}` : encodedPath;
}

export interface PreparedUploadImage {
  blob: Blob;
  dataUrl: string;
  filename: string;
  contentType: string;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read image data.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(blob);
  });
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Selected file could not be decoded as an image.'));
    };
    img.src = objectUrl;
  });
}

/**
 * Validates and optimizes a user-selected product image file into a crisp,
 * lightweight WebP (or JPEG fallback) blob ready for permanent upload to
 * Firebase Storage or the backend `/uploads/` directory.
 */
export async function prepareProductImageForUpload(file: File): Promise<PreparedUploadImage> {
  const mime = (file.type || '').toLowerCase();
  if (!ALLOWED_UPLOAD_MIME_TYPES.has(mime)) {
    throw new Error('Please upload a JPG, PNG, WebP, or GIF image file.');
  }
  if (file.size > MAX_INPUT_IMAGE_BYTES) {
    throw new Error('Image file is too large. Please select an image under 15 MB.');
  }

  const baseName = file.name
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .toLowerCase()
    .slice(0, 64) || 'product-image';

  // Keep small animated GIFs untouched
  if (mime === 'image/gif' && file.size <= MAX_PRODUCT_IMAGE_BYTES) {
    const dataUrl = await blobToDataUrl(file);
    return {
      blob: file,
      dataUrl,
      filename: `${baseName}.gif`,
      contentType: 'image/gif',
    };
  }

  try {
    const img = await loadImageElement(file);
    const maxDim = 1400;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const targetW = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
    const targetH = Math.max(1, Math.round((img.naturalHeight || 1) * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas unavailable');
    }
    ctx.drawImage(img, 0, 0, targetW, targetH);

    // Prefer crisp WebP; gracefully fall back to JPEG if browser lacks WebP encoder
    const targetMime = mime === 'image/png' || mime === 'image/webp' ? 'image/webp' : 'image/webp';
    const encodedBlob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), targetMime, 0.86)
    );

    const finalBlob =
      encodedBlob && encodedBlob.size > 0 && encodedBlob.type === 'image/webp'
        ? encodedBlob
        : await new Promise<Blob | null>((resolve) =>
            canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.88)
          );

    if (finalBlob && finalBlob.size > 0 && finalBlob.size <= MAX_PRODUCT_IMAGE_BYTES) {
      const ext = finalBlob.type === 'image/webp' ? 'webp' : 'jpg';
      const dataUrl = await blobToDataUrl(finalBlob);
      return {
        blob: finalBlob,
        dataUrl,
        filename: `${baseName}.${ext}`,
        contentType: finalBlob.type,
      };
    }
  } catch {
    // Fall back to original file if within the 5 MB permanent storage limit
  }

  if (file.size > MAX_PRODUCT_IMAGE_BYTES) {
    throw new Error('Could not compress image under 5 MB. Please choose a smaller image.');
  }

  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  const dataUrl = await blobToDataUrl(file);
  return {
    blob: file,
    dataUrl,
    filename: `${baseName}.${ext}`,
    contentType: mime,
  };
}
