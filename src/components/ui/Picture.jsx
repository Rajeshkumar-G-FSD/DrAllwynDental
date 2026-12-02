import { images } from '../../data/images.js';

/**
 * Responsive <picture> for a registered photo: AVIF → WebP → JPEG fallback,
 * 640w/1280w variants, lazy-loaded unless `priority`.
 */
export default function Picture({ name, alt, className = '', imgClassName = '', sizes = '(min-width: 1024px) 50vw, 100vw', priority = false, width = 1280, height = 853 }) {
  const base = `/images/photos/${name}`;
  const altText = alt ?? images[name]?.alt ?? '';
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={`${base}-640.avif 640w, ${base}-1280.avif 1280w`} sizes={sizes} />
      <source type="image/webp" srcSet={`${base}-640.webp 640w, ${base}-1280.webp 1280w`} sizes={sizes} />
      <img
        src={`${base}-1280.jpg`}
        srcSet={`${base}-640.jpg 640w, ${base}-1280.jpg 1280w`}
        sizes={sizes}
        alt={altText}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchpriority={priority ? 'high' : undefined}
        className={imgClassName}
      />
    </picture>
  );
}
