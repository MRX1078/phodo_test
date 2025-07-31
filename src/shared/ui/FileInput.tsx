import { Button, ButtonProps, Icon } from '@shared/ui';
import React, { useRef, useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

export interface FileWithCopies {
  id: number;
  file: File;
  copies: number;
  pagesCount?: number;
  uploading?: boolean;
  error?: string;
}

interface FileInputProps {
  onFilesChange: (files: File[]) => void;
  buttonText?: string;
  buttonProps?: ButtonProps;
  className?: string;
  multiple?: boolean;
  accept?: string;
  disabled?: boolean;
}

export const FileInput: React.FC<FileInputProps> = ({
  onFilesChange,
  buttonText,
  buttonProps = {},
  className = '',
  multiple = false,
  accept = 'image/*, application/*, .doc, .docx, .pdf',
  disabled = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const { t } = useTranslation('common');

  const handleButtonClick = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 0) {
      onFilesChange(selectedFiles);
    }
    e.target.value = ''; // Сброс для возможности повторной загрузки тех же файлов
  };

  const handleDragEnter = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) {
        setIsDragging(true);
      }
    },
    [disabled],
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled && e.dataTransfer.types.includes('Files')) {
        e.dataTransfer.dropEffect = 'copy';
      } else {
        e.dataTransfer.dropEffect = 'none';
      }
    },
    [disabled],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (disabled) return;

      const files = Array.from(e.dataTransfer.files || []);
      if (files.length > 0) {
        onFilesChange(files);
      }
    },
    [disabled, onFilesChange],
  );

  return (
    <div
      className={`relative flex flex-col gap-3 ${className}`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Overlay для drag and drop */}
      {isDragging && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl border-2 border-dashed border-blue-500 bg-blue-500/20">
          <div className="rounded-lg bg-white/80 p-4 text-center dark:bg-black/80">
            <p className="text-lg font-medium">{t('fileInput.dropFiles')}</p>
          </div>
        </div>
      )}

      <div className={`flex flex-col gap-2 ${isDragging ? 'opacity-50' : ''}`}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          multiple={multiple}
          accept={accept}
          disabled={disabled}
        />
        <Button onClick={handleButtonClick} {...buttonProps} disabled={disabled}>
          {buttonText || t('offer.modal.upload.btn')}
        </Button>
      </div>
    </div>
  );
};
