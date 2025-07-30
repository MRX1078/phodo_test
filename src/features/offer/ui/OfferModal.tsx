import {
  CopyFormat,
  DocumentFormat,
  PhotoIdFormat,
  PhototFormat,
  PolaroidFormat,
  PrintColor,
  ScanFormat,
  ServiceType,
} from '@shared/types';
import { Button, FileInput } from '@shared/ui';
import { Modal } from '@shared/ui/Modal';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useOfferModal } from '../model/useOfferModal'; // Путь к вашему хуку

interface OfferModalProps {
  onClose: () => void;
  isOpen: boolean;
  service: ServiceType;
  machineId: number;
}

export const OfferModal: React.FC<OfferModalProps> = ({
  onClose,
  isOpen,
  service,
  machineId,
}) => {
  const { t } = useTranslation('common');
  const {
    selectedColor,
    setSelectedColor,
    selectedFormat,
    setSelectedFormat,
    duplex,
    setDuplex,
    files,
    addFiles,
    changeFileCopies,
    removeFile,
    totalPrice,
    loading,
    getCartData,
  } = useOfferModal({ service, machineId });

  const getAvailableFormats = useMemo(() => {
    switch (service) {
      case ServiceType.document_print:
        return Object.values(DocumentFormat);
      case ServiceType.photo_print:
        return Object.values(PhototFormat);
      case ServiceType.polaroid_print:
        return Object.values(PolaroidFormat);
      case ServiceType.photo_id:
        return Object.values(PhotoIdFormat);
      case ServiceType.scan:
        return Object.values(ScanFormat);
      case ServiceType.copy:
        return Object.values(CopyFormat);
      default:
        return [];
    }
  }, [service]);

  const handleFilesChange = (newFiles: File[]) => {
    addFiles(newFiles);
  };

  const handleOffer = () => {
    if (selectedColor && selectedFormat) {
      // Получаем данные для корзины
      const cartData = getCartData();

      // Сохраняем в localStorage
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      cart.push({
        service,
        machineId,
        files: cartData,
        totalPrice,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('cart', JSON.stringify(cart));

      onClose();
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center gap-12">
        <h3 className="text-[40px] font-normal">{t(`offer.modal.titles.${service}`)}</h3>

        {/* Секция загрузки файлов */}
        <div className="bg-grey-16 flex w-full flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
          <h4 className="text-2xl">{t('offer.modal.upload.title')}</h4>
          <FileInput onFilesChange={() => handleFilesChange} multiple />
          {/* Список загруженных файлов */}
          {files.length > 0 && (
            <div className="mt-4">
              <ul className="space-y-3">
                {files.map((file) => (
                  <li
                    key={file.id}
                    className="flex items-center justify-between rounded-lg bg-gray-100 p-3"
                  >
                    <div className="flex w-full items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">
                          {file.file.name}
                          {file.uploading && (
                            <span className="ml-2 text-blue-500">(Uploading...)</span>
                          )}
                          {file.error && (
                            <span className="ml-2 text-red-500">
                              (Error: {file.error})
                            </span>
                          )}
                        </div>
                        {file.pagesCount && (
                          <div className="text-sm text-gray-500">
                            Pages: {file.pagesCount}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => changeFileCopies(file.id, file.copies - 1)}
                          disabled={file.copies <= 1 || file.uploading}
                          className="rounded p-1 hover:bg-gray-200 disabled:opacity-50"
                        >
                          <span className="text-lg">−</span>
                        </button>
                        <span className="w-8 text-center">{file.copies}</span>
                        <button
                          onClick={() => changeFileCopies(file.id, file.copies + 1)}
                          disabled={file.uploading}
                          className="rounded p-1 hover:bg-gray-200 disabled:opacity-50"
                        >
                          <span className="text-lg">+</span>
                        </button>
                      </div>

                      <button
                        onClick={() => removeFile(file.id)}
                        disabled={file.uploading}
                        className="ml-3 text-red-500 hover:text-red-700 disabled:opacity-50"
                        aria-label="Remove file"
                      >
                        <span className="text-lg">×</span>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Секция выбора цвета */}
        <div className="flex flex-col gap-4">
          <div className="bg-grey-16 flex flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
            <h3 className="text-2xl">{t('offer.modal.сolorized.title')}</h3>
            <div className="flex flex-row gap-3">
              <div
                className={`bg-grey-16 flex h-28 w-[242px] flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${
                  selectedColor === PrintColor.bw ? 'ring-2 ring-white' : ''
                }`}
                onClick={() => setSelectedColor(PrintColor.bw)}
              >
                <h4 className="text-regular font-normal">Ч/Б печать</h4>
                <div className="flex flex-row justify-end">
                  <div
                    className={`bg-grey-16 h-9 w-9 rounded-4xl backdrop-blur-sm ${
                      selectedColor === PrintColor.bw ? 'bg-white' : ''
                    }`}
                  />
                </div>
              </div>
              <div
                className={`bg-grey-16 flex h-28 w-[242px] flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${
                  selectedColor === PrintColor.color ? 'ring-2 ring-white' : ''
                }`}
                onClick={() => setSelectedColor(PrintColor.color)}
              >
                <h4 className="text-regular font-normal">Цветная печать</h4>
                <div className="flex flex-row justify-end">
                  <div
                    className={`bg-grey-16 h-9 w-9 rounded-4xl backdrop-blur-sm ${
                      selectedColor === PrintColor.color ? 'bg-white' : ''
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Чекбокс для двусторонней печати */}
          <div className="bg-grey-16 flex items-center gap-3 rounded-2xl px-6 py-4 backdrop-blur-sm">
            <input
              type="checkbox"
              id="duplex"
              checked={duplex}
              onChange={(e) => setDuplex(e.target.checked)}
              className="h-5 w-5 rounded"
            />
            <label htmlFor="duplex" className="text-lg">
              {t('offer.modal.duplex')}
            </label>
          </div>
          {/* Секция выбора формата */}
          {getAvailableFormats.length > 0 && (
            <div className="bg-grey-16 flex flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
              <h3 className="text-2xl">{t('offer.modal.format.title')}</h3>
              <div className="flex flex-row flex-wrap gap-3">
                {getAvailableFormats.map((format) => (
                  <div
                    key={format}
                    className={`bg-grey-16 flex h-28 w-[242px] flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${
                      selectedFormat === format ? 'ring-2 ring-white' : ''
                    }`}
                    onClick={() => setSelectedFormat(format)}
                  >
                    <h4 className="text-regular font-normal">{format}</h4>
                    <div className="flex flex-row justify-end">
                      <div
                        className={`h-9 w-9 rounded-full ${
                          selectedFormat === format ? 'bg-white' : 'bg-grey-16'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Кнопка с итоговой ценой */}
        <div className="flex w-full flex-col gap-4">
          <Button
            color="primary"
            className="py-4 text-xl"
            onClick={handleOffer}
            disabled={
              loading ||
              !selectedColor ||
              !selectedFormat ||
              files.length === 0 ||
              files.some((f) => f.uploading || f.error)
            }
          >
            {loading
              ? t('offer.modal.calculating')
              : `${t('offer.modal.add_to_cart')}${totalPrice > 0 ? ` (${totalPrice} ₽)` : ''}`}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
