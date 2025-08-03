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
import { Button, FileInput, Icon, SumComponent } from '@shared/ui';
import { Modal } from '@shared/ui/Modal';
import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useOfferModal } from '../model/useOfferModal';
import { useNavigate } from 'react-router';

interface OfferModalProps {
  onClose: () => void;
  isOpen: boolean;
  service: ServiceType;
  machineId: number;
  initialColor?: PrintColor | null;
}

const servicesWithColorSelection = [
  ServiceType.document_print,
  ServiceType.copy,
];

// Изменение здесь: убрали ServiceType.copy
const servicesWithDuplex = [ServiceType.document_print];

export const OfferModal: React.FC<OfferModalProps> = ({
  onClose,
  isOpen,
  service,
  machineId,
  initialColor,
}) => {
  const { t } = useTranslation('common');
  const navigate = useNavigate();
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
    filePrices,
    clearState,
  } = useOfferModal({ service, machineId });

  const isColorLocked = !!initialColor;

  useEffect(() => {
    if (isOpen) {
      if (initialColor) {
        setSelectedColor(initialColor);
      } else if (
        [ServiceType.photo_print, ServiceType.polaroid_print].includes(service)
      ) {
        setSelectedColor(PrintColor.color);
      }
    } else {
      clearState();
    }
  }, [isOpen, service, initialColor, setSelectedColor, clearState]);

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
    const cartData = getCartData();
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push({
      id: Date.now(),
      ...cartData,
    });
    localStorage.setItem('cart', JSON.stringify(cart));
    onClose();
    navigate('/cart');
  };

  const showColorSelection = servicesWithColorSelection.includes(service);
  const showDuplex = servicesWithDuplex.includes(service);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center gap-12">
        <h3 className="text-[40px] font-normal">{t(`offer.modal.titles.${service}`)}</h3>

        <div className="bg-grey-16 flex w-full flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
          <h4 className="text-2xl">{t('offer.modal.upload.title')}</h4>
          <FileInput
            onFilesChange={handleFilesChange}
            multiple={
              service === ServiceType.document_print ||
              service === ServiceType.copy ||
              service === ServiceType.scan
            }
          />

          {files.length > 0 && (
            <div className="mt-4">
              <ul className="space-y-3">
                {files.map((file) => (
                  <li key={file.id} className="flex items-center justify-between">
                    <div className="bg-gray-16 flex w-full flex-row items-center justify-between rounded-lg py-3 pr-5 pl-6 backdrop-blur-sm">
                      <div className="flex min-w-0 flex-row items-center gap-2">
                        <Icon
                          type="eye"
                          size={28}
                          onClick={() => window.open(file.url, '_blank')}
                        />
                        <div className="max-w-[260px] truncate font-medium">
                          {file.file.name}
                          {file.uploading && (
                            <span className="ml-2 text-blue-500">(Uploading...)</span>
                          )}
                          {file.error && (
                            <span className="ml-2 text-red-500">(Ошибка: {file.error})</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => changeFileCopies(file.id, file.copies - 1)}
                          disabled={file.copies <= 1 || file.uploading}
                          className="bg-grey-16 flex h-7 w-7 shrink-0 items-center justify-center rounded-4xl backdrop-blur-sm disabled:opacity-50"
                        >
                          <Icon type="minus" size={12} />
                        </button>
                        <span className="w-8 text-center">{file.copies}</span>
                        <button
                          onClick={() => changeFileCopies(file.id, file.copies + 1)}
                          disabled={file.uploading}
                          className="bg-grey-16 flex h-7 w-7 shrink-0 items-center justify-center rounded-4xl backdrop-blur-sm disabled:opacity-50"
                        >
                          <Icon type="plus" size={12} className="color-white" />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFile(file.id)}
                      disabled={file.uploading}
                      className="ml-3 text-red-500 hover:text-red-700 disabled:opacity-50"
                      aria-label="Remove file"
                    >
                      <Icon type="trash" size={28} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex w-full flex-col gap-4">
          {showColorSelection && (
            <div className="bg-grey-16 flex flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
              <h3 className="text-2xl">{t('offer.modal.сolorized.title')}</h3>
              <div className="flex flex-row gap-3">
                <div
                  className={`bg-grey-16 flex h-28 w-[242px] flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${
                    selectedColor === PrintColor.bw ? 'ring-2 ring-white' : ''
                  } ${isColorLocked && selectedColor !== PrintColor.bw ? 'hidden' : ''} ${
                    isColorLocked ? 'cursor-default' : 'cursor-pointer'
                  }`}
                  onClick={() => !isColorLocked && setSelectedColor(PrintColor.bw)}
                >
                  <h4 className="text-regular font-normal">
                    {t('offer.modal.сolorized.bw')}
                  </h4>
                  <div className="flex flex-row justify-end">
                    <div
                      className={`h-9 w-9 rounded-full ${
                        selectedColor === PrintColor.bw ? 'bg-white' : 'bg-grey-16'
                      }`}
                    />
                  </div>
                </div>
                <div
                  className={`bg-grey-16 flex h-28 w-[242px] flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${
                    selectedColor === PrintColor.color ? 'ring-2 ring-white' : ''
                  } ${isColorLocked && selectedColor !== PrintColor.color ? 'hidden' : ''} ${
                    isColorLocked ? 'cursor-default' : 'cursor-pointer'
                  }`}
                  onClick={() => !isColorLocked && setSelectedColor(PrintColor.color)}
                >
                  <h4 className="text-regular font-normal">
                    {t('offer.modal.сolorized.color')}
                  </h4>
                  <div className="flex flex-row justify-end">
                    <div
                      className={`h-9 w-9 rounded-full ${
                        selectedColor === PrintColor.color ? 'bg-white' : 'bg-grey-16'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {showDuplex && (
            <div
              className={`bg-grey-16 flex cursor-pointer items-center gap-3 rounded-2xl px-6 py-4 backdrop-blur-sm ${duplex ? 'ring-2 ring-white' : ''}`}
              onClick={() => setDuplex(!duplex)}
            >
              <div className={`h-5 w-5 rounded-sm ${duplex ? 'bg-white' : 'bg-grey-32'}`} />
              <label className="cursor-pointer text-lg">{t('offer.modal.duplex')}</label>
            </div>
          )}

          {getAvailableFormats.length > 0 && (
            <div className="bg-grey-16 flex flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
              <h3 className="text-2xl">{t('offer.modal.format.title')}</h3>
              <div className="flex flex-row flex-wrap gap-3">
                {getAvailableFormats.map((format) => (
                  <div
                    key={format}
                    className={`bg-grey-16 flex h-28 w-[242px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${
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

        <div className="flex w-full flex-col gap-4">
          <SumComponent
            sum={totalPrice}
            items={files.map((file) => ({
              name: file.file.name || '',
              price: filePrices[file.id] || 0,
            }))}
          />
          <Button
            color="primary"
            className="text-xl"
            onClick={handleOffer}
            disabled={
              loading ||
              !selectedColor ||
              !selectedFormat ||
              files.length === 0 ||
              files.some((f) => f.uploading || f.error)
            }
          >
            {loading ? t('offer.modal.calculating') : t('offer.modal.add_to_cart')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
