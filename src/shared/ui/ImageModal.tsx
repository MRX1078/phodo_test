import React, { useState, useEffect, useCallback } from 'react';

interface ImageModalProps {
  src: string;
  alt?: string;
  previewClassName?: string;
  fullscreenClassName?: string;
}

const ImageModal: React.FC<ImageModalProps> = ({
  src,
  alt = '',
  previewClassName = '',
  fullscreenClassName = '',
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const openFullscreen = useCallback(() => setIsFullscreen(true), []);
  const closeFullscreen = useCallback(() => setIsFullscreen(false), []);

  // Обработка закрытия по ESC
  useEffect(() => {
    if (!isFullscreen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFullscreen();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, closeFullscreen]);

  // Блокировка скролла при открытом модальном окне
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFullscreen]);

  return (
    <>
      {/* Превью-изображение */}
      <img
        src={src}
        alt={alt}
        onClick={openFullscreen}
        className={`cursor-pointer object-cover ${previewClassName}`}
      />

      {/* Полноэкранный режим */}
      {isFullscreen && (
        <div
          className="bg-opacity-95 fixed inset-0 z-[1000] flex items-center justify-center bg-black p-4"
          onClick={closeFullscreen}
        >
          <button
            className="absolute top-6 right-6 z-50 text-5xl text-white transition-colors hover:text-gray-300"
            onClick={closeFullscreen}
            aria-label="Close image"
          >
            &times;
          </button>

          <div className="relative flex h-full w-full items-center justify-center">
            <img
              src={src}
              alt={`Fullscreen ${alt}`}
              className={`max-h-full max-w-full object-contain ${fullscreenClassName}`}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxHeight: '90vh',
                maxWidth: '90vw',
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default ImageModal;
