import { useState } from 'react';
import { Diamond } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#202020] via-[#181818] to-[#141414] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Diamond className="w-8 h-8 text-[#E5C36B]/70 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#A5A5A5] max-w-[180px] leading-relaxed">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
