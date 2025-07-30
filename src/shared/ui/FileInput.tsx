// Изменения в FileInput.tsx
import { Button, ButtonProps, Icon } from '@shared/ui';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

// Новый интерфейс для файлов с количеством копий
export interface FileWithCopies {
  file: File;
  copies: number;
}

interface FileInputProps {
  onFilesChange: (files: FileWithCopies[]) => void; // Изменен тип
  buttonText?: string;
  buttonProps?: ButtonProps;
  className?: string;
  multiple?: boolean;
  accept?: string;
}

export const FileInput: React.FC<FileInputProps> = ({
  onFilesChange,
  buttonText,
  buttonProps = {},
  className = '',
  multiple = false,
  accept = 'image/*, application/*, .doc, .docx, .pdf',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<FileWithCopies[]>([]); // Изменен тип состояния
  const { t } = useTranslation('common');

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);

    // Создаем объекты с количеством копий (по умолчанию 1)
    const newFiles: FileWithCopies[] = selectedFiles.map((file) => ({
      file,
      copies: 1,
    }));

    if (multiple) {
      const updatedFiles = [...files, ...newFiles];
      setFiles(updatedFiles);
      onFilesChange(updatedFiles);
    } else {
      setFiles(newFiles);
      onFilesChange(newFiles);
    }
  };

  // Функция для изменения количества копий
  const changeCopies = (index: number, change: number) => {
    const newFiles = [...files];
    const newCopies = newFiles[index].copies + change;

    // Гарантируем минимум 1 копию
    if (newCopies > 0) {
      newFiles[index] = {
        ...newFiles[index],
        copies: newCopies,
      };
      setFiles(newFiles);
      onFilesChange(newFiles);
    }
  };

  const removeFile = (index: number) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  };

  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <div className="flex flex-col gap-2">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          multiple={multiple}
          accept={accept}
        />
        <Button onClick={handleButtonClick} {...buttonProps}>
          {t('offer.modal.upload.btn')}
        </Button>
      </div>

      {files.length > 0 && (
        <ul className="flex flex-col gap-6">
          {files.map((fileWithCopies, index) => (
            <li
              key={`${fileWithCopies.file.name}-${index}`}
              className="flex items-center justify-between"
            >
              <div className="bg-grey-16 flex w-full items-center gap-3 rounded-2xl p-2 py-3 pr-5 pl-6">
                <Icon type="eye" size={24} />
                <div className="flex w-full items-center font-normal">
                  <span className="max-w-[280px] truncate text-lg">
                    {fileWithCopies.file.name}
                  </span>
                </div>
                <div className="flex flex-row items-center gap-2">
                  <button
                    onClick={() => changeCopies(index, -1)}
                    disabled={fileWithCopies.copies <= 1}
                  >
                    <Icon type="minus" size={28} className="overflow-hidden" />
                  </button>
                  <span className="text-[16px] font-normal">{fileWithCopies.copies}</span>
                  <button onClick={() => changeCopies(index, 1)}>
                    <Icon type="plus" size={28} className="overflow-hidden" />
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="ml-2 text-red-500 hover:text-red-700"
                aria-label="Remove file"
              >
                <Icon type="trash" size={24} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
