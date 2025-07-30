import { Button, ButtonProps, Icon } from '@shared/ui';
import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface FileInputProps {
  onFilesChange: (files: File[]) => void;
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
  const [files, setFiles] = useState<File[]>([]);
  const { t } = useTranslation('common');
  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (multiple) {
      const updatedFiles = [...files, ...selectedFiles];
      setFiles(updatedFiles);
      onFilesChange(updatedFiles);
    } else {
      setFiles(selectedFiles);
      onFilesChange(selectedFiles);
    }
  };

  const removeFile = (index: number) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="flex flex-col gap-2">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          multiple={multiple}
          accept={accept}
        />
        <Button
          onClick={handleButtonClick}
          startContentIcon={<Icon type="upload" />}
          {...buttonProps}
        >
          {buttonText || t('upload_file')}
        </Button>
      </div>

      {files.length > 0 && (
        <div className="mt-2">
          <h3 className="mb-2 text-sm font-normal">{t('selected_files')}</h3>
          <ul className="space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="flex items-center justify-between rounded-md bg-gray-50 p-2"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate font-normal">{file.name}</div>
                  <div className="text-xs text-gray-500">
                    {formatFileSize(file.size)} • {file.type}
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
        </div>
      )}
    </div>
  );
};
