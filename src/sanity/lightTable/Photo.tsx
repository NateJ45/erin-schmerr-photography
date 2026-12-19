// Safe to edit by hand
// One photograph in the Studio: square corners, no frame, her crop kept. It starts as Sanity's
// small blur and sharpens once (not with reduced motion). No photo yet: a still block, no shimmer.
import { useState } from 'react';
import { coverSrc, type CoverImage } from '../../lib/studio-covers';

export function Photo({
  image,
  width,
  ratio = [4, 5],
  eager,
}: {
  image: CoverImage | null | undefined;
  /** The widest it is drawn, in CSS pixels. */
  width: number;
  ratio?: [number, number];
  eager?: boolean;
}) {
  const [shown, setShown] = useState(false);
  const h = Math.round((width * ratio[1]) / ratio[0]);
  return (
    <span
      className="lt-photo"
      style={{
        aspectRatio: `${ratio[0]} / ${ratio[1]}`,
        ...(image?.lqip ? { backgroundImage: `url("${image.lqip}")` } : {}),
      }}
    >
      {image?.url ? (
        <img
          src={coverSrc(image, width, h)}
          srcSet={`${coverSrc(image, width, h)} 1x, ${coverSrc(image, width * 2, h * 2)} 2x`}
          width={width}
          height={h}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          data-shown={shown || undefined}
          // A picture already in the browser's cache can finish before React listens for it.
          ref={(el) => {
            if (el?.complete) setShown(true);
          }}
          onLoad={() => setShown(true)}
          onError={() => setShown(true)}
        />
      ) : null}
    </span>
  );
}
