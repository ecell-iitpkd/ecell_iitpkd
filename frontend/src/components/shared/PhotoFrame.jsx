import { useState } from 'react';
import './PhotoFrame.css';

export default function PhotoFrame({
  src,
  srcSet,
  sizes,
  alt = '',
  placeholder,
  ratio = '16 / 10',
  loading = 'lazy',
}) {
  const [failedSource, setFailedSource] = useState(null);

  return (
    <div className="photo-frame" style={{ aspectRatio: ratio }}>
      {src && failedSource !== src ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailedSource(src)}
        />
      ) : (
        <div className="photo-frame__placeholder">
          <strong>Photo placeholder</strong>
          <span>{placeholder || alt || 'Image for this section'}</span>
        </div>
      )}
    </div>
  );
}
