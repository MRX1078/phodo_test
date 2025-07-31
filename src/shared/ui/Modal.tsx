import React, { useEffect, ReactNode, useState } from 'react';
import { Icon } from './Icon';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  haveCloseBtn?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  haveCloseBtn = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  // Управление анимациями и рендерингом
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
      setTimeout(() => setShouldRender(false), 300);
    }
  }, [isOpen]);

  // Блокировка скролла при открытой модалке
  useEffect(() => {
    if (shouldRender) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Блюр-фон с анимацией */}
      <div
        className={`bg-black-100 absolute inset-0 backdrop-blur-sm transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Контент модалки с анимацией */}
      <div
        className={`bg-grey-16 relative z-10 flex max-h-[97vh] w-full max-w-[83vw] flex-col gap-[10px] overflow-y-auto rounded-[48px] p-12 backdrop-blur-sm transition-all duration-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {haveCloseBtn && (
          <div className="flex flex-row justify-end">
            <div
              className="bg-grey-16 flex cursor-pointer justify-center rounded-4xl p-[23px] transition-colors hover:bg-gray-700"
              onClick={onClose}
            >
              <Icon type="close" size={18} />
            </div>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};
