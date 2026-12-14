import React, { useEffect, useRef, useState } from 'react';

import { cn } from '../lib/utils';

export interface ISmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /**
   * Load straight away with high priority (like next/image `priority`).
   * Use for images visible on first screen, e.g. the hero photos.
   */
  priority?: boolean;
  /** Turn off the shimmer, e.g. for transparent logos. */
  noSkeleton?: boolean;
}

/**
 * Drop-in replacement for <img> that works like next/image:
 * lazy loads by default, decodes off the main thread, and shows a skeleton
 * shimmer until the image has loaded, then fades it in.
 */
export const SmartImage: React.FC<ISmartImageProps> = ({
  alt,
  priority = false,
  noSkeleton = false,
  className,
  onLoad,
  onError,
  loading,
  ...props
}) => {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Images served from cache can finish before React attaches onLoad
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, [props.src]);

  return (
    <img
      ref={ref}
      alt={alt}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      decoding={priority ? 'sync' : 'async'}
      // React 19 supports fetchPriority on <img>
      fetchPriority={priority ? 'high' : 'auto'}
      className={cn(className, !noSkeleton && (loaded ? 'img-loaded' : 'img-skeleton'))}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true);
        onError?.(e);
      }}
      {...props}
    />
  );
};

export default SmartImage;
