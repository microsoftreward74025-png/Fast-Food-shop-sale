import { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAEAE4] text-[#575752] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="h-7 w-7 mb-2 stroke-[1.5] text-[#1B4332]" aria-hidden="true" />
        <p className="text-sm font-medium text-[#141413]">{fallbackTitle || 'Northfield Studio'}</p>
        <p className="mt-1 text-xs text-[#575752] max-w-[28ch]">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EAEAE4] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
