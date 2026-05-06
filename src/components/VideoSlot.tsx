import { useState } from 'react';
import { ModusWcTypography } from '@trimble-oss/moduswebcomponents-react';
import { Icon } from './Icon';

export interface VideoSlotProps {
  src?: string;
  poster?: string;
  caption?: string;
  fallback?: string;
}

export function VideoSlot({
  src,
  poster,
  caption,
  fallback = 'Drop a prototype video here',
}: VideoSlotProps) {
  const [errored, setErrored] = useState(false);
  const showVideo = !!src && !errored;

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="image-slot">
        {showVideo ? (
          <video
            src={src}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            onError={() => setErrored(true)}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 px-4">
            <Icon name="video" size="lg" />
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
