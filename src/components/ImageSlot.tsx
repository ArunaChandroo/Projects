import { useState } from 'react';
import { ModusWcTypography } from '@trimble-oss/moduswebcomponents-react';
import { Icon } from './Icon';

export interface ImageSlotProps {
  src?: string;
  alt?: string;
  caption?: string;
  fallback?: string;
}

export function ImageSlot({
  src,
  alt = '',
  caption,
  fallback = 'Drop a screenshot here',
}: ImageSlotProps) {
  const [errored, setErrored] = useState(false);
  const showImage = !!src && !errored;

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="image-slot">
        {showImage ? (
          <img src={src} alt={alt} onError={() => setErrored(true)} />
        ) : (
          <div className="flex flex-col items-center gap-2 px-4">
            <Icon name="image" size="lg" />
            <ModusWcTypography
              hierarchy="p"
              size="sm"
              weight="normal"
              label={fallback}
            />
          </div>
        )}
      </div>
      {caption ? (
        <ModusWcTypography
          customClass="slide-eyebrow"
          hierarchy="p"
          size="xs"
          weight="normal"
          label={caption}
        />
      ) : null}
    </div>
  );
}
