import { useEffect } from 'react';

export interface LightboxEntry {
  image: string;
  label: string;
}

export function LightboxModal({
  entries,
  index,
  onClose,
  onChangeIndex,
}: {
  entries: LightboxEntry[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % entries.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + entries.length) % entries.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, entries.length, onClose, onChangeIndex]);

  if (index === null || !entries[index]) return null;
  const current = entries[index];

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-label="Image viewer"
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        aria-label="Close"
        onClick={onClose}
      >
        ✕
      </button>

      <button
        type="button"
        className="lightbox-arrow prev"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((index - 1 + entries.length) % entries.length);
        }}
      >
        ‹
      </button>

      <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
        <img src={current.image} alt={current.label} />
      </div>

      <button
        type="button"
        className="lightbox-arrow next"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((index + 1) % entries.length);
        }}
      >
        ›
      </button>

      <div className="lightbox-counter">
        {index + 1} / {entries.length}
      </div>
    </div>
  );
}
