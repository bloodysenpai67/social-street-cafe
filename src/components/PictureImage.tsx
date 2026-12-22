import type { ImageAsset } from '../data/cafeData';

interface PictureImageProps {
  asset: ImageAsset;
  sizes: string;
  className?: string;
  priority?: 'high' | 'low';
  lazy?: boolean;
}

export function PictureImage({
  asset,
  sizes,
  className = '',
  priority,
  lazy = true,
}: PictureImageProps) {
  const webpSrcSet = asset.widths
    .map((w) => `./images/${asset.slug}-${w}w.webp ${w}w`)
    .join(', ');

  return (
    <picture className="block w-full h-full">
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={`./images/${asset.slug}.jpg`}
        alt={asset.alt}
        width={asset.fallbackWidth}
        height={asset.fallbackHeight}
        sizes={sizes}
        loading={lazy ? 'lazy' : 'eager'}
        decoding={priority === 'high' ? 'sync' : 'async'}
        {...(priority ? { fetchPriority: priority } : {})}
        className={className}
      />
    </picture>
  );
}
