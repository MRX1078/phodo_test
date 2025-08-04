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
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

interface FileWithOptions {
  id: number;
  file: File;
  url: string;
  copies: number;
  uploading?: boolean;
  error?: string;
  color: PrintColor;
  format: string;
  duplex: boolean;
  price: number;
}

interface OfferModalProps {
  onClose: () => void;
  isOpen: boolean;
  service: ServiceType;
  machineId: number;
  initialColor?: PrintColor | null;
}

const servicesWithColorSelection = [ServiceType.document_print, ServiceType.copy];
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

  const [files, setFiles] = useState<FileWithOptions[]>([]);
  const [selectedFileId, setSelectedFileId] = useState<number | null>(null);

  const selectedFile = useMemo(
    () => files.find((f) => f.id === selectedFileId),
    [files, selectedFileId],
  );

  const isColorLocked = !!initialColor;

  const getAvailableFormats = useMemo(() => {
    switch (service) {
      case ServiceType.document_print: return Object.values(DocumentFormat);
      case ServiceType.photo_print: return Object.values(PhototFormat);
      case ServiceType.polaroid_print: return Object.values(PolaroidFormat);
      case ServiceType.photo_id: return Object.values(PhotoIdFormat);
      case ServiceType.scan: return Object.values(ScanFormat);
      case ServiceType.copy: return Object.values(CopyFormat);
      default: return [];
    }
  }, [service]);

  const updateFileOption = (fileId: number, option: Partial<Omit<FileWithOptions, 'id' | 'file' | 'url'>>) => {
    setFiles((currentFiles) =>
      currentFiles.map((f) => (f.id === fileId ? { ...f, ...option } : f)),
    );
  };
  
  const handleFilesChange = (newFiles: File[]) => {
    const defaultFormat = getAvailableFormats[0] || '';
    const filesToAdd: FileWithOptions[] = newFiles.map((file, index) => ({
      id: Date.now() + index,
      file,
      url: URL.createObjectURL(file),
      copies: 1,
      color: initialColor || PrintColor.bw,
      format: defaultFormat,
      duplex: false,
      price: 50, // Примерная начальная цена
    }));
    setFiles((current) => [...current, ...filesToAdd]);
    if (!selectedFileId && filesToAdd.length > 0) {
      setSelectedFileId(filesToAdd[0].id);
    }
  };

  const changeFileCopies = (fileId: number, newCopies: number) => {
    if (newCopies > 0) {
      updateFileOption(fileId, { copies: newCopies });
    }
  };

  const removeFile = (fileId: number) => {
    setFiles((current) => current.filter((f) => f.id !== fileId));
    if (selectedFileId === fileId) {
      const remainingFiles = files.filter(f => f.id !== fileId);
      setSelectedFileId(remainingFiles.length > 0 ? remainingFiles[0].id : null);
    }
  };
  
  useEffect(() => {
      if (!isOpen) {
          setFiles([]);
          setSelectedFileId(null);
      }
  }, [isOpen]);

  const handleOffer = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const newCartItems = files.map(file => ({
      id: file.id,
      service,
      machineId,
      files: [{ name: file.file.name, size: file.file.size }],
      totalPrice: file.price * file.copies,
      priceDetails: {
        color: file.color,
        format: file.format,
        duplex: file.duplex,
        copies: file.copies,
      },
    }));
    
    localStorage.setItem('cart', JSON.stringify([...cart, ...newCartItems]));
    onClose();
    navigate('/cart');
  };

  const totalPrice = useMemo(() => {
    return files.reduce((total, file) => total + file.price * file.copies, 0);
  }, [files]);
  
  const showColorSelection = servicesWithColorSelection.includes(service);
  const showDuplex = servicesWithDuplex.includes(service);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center gap-8">
        <h3 className="text-[40px] font-normal">{t(`offer.modal.titles.${service}`)}</h3>

        <div className="bg-grey-16 flex w-full flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
          <h4 className="text-2xl">{t('offer.modal.upload.title')}</h4>
          <FileInput onFilesChange={handleFilesChange} multiple />
          {files.length > 0 && (
            <div className="mt-4 max-h-[250px] overflow-y-auto pr-2">
              <ul className="space-y-3">
                {files.map((file) => (
                  <li
                    key={file.id}
                    className={`flex items-center justify-between rounded-lg transition-all duration-200 ${
                      selectedFileId === file.id ? 'ring-2 ring-white' : 'ring-1 ring-transparent'
                    }`}
                    onClick={() => setSelectedFileId(file.id)}
                  >
                    <div className="bg-grey-32 flex w-full cursor-pointer flex-row items-center justify-between rounded-lg py-3 pr-5 pl-6 backdrop-blur-sm">
                      <div className="flex min-w-0 flex-row items-center gap-4">
                        <Icon type="eye" size={28} onClick={(e) => { e.stopPropagation(); window.open(file.url, '_blank'); }} />
                        <div className="max-w-[200px] truncate font-medium">{file.file.name}</div>
                      </div>
                      <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                        <button onClick={() => changeFileCopies(file.id, file.copies - 1)} className="bg-grey-16 flex h-7 w-7 shrink-0 items-center justify-center rounded-full backdrop-blur-sm disabled:opacity-50"><Icon type="minus" size={12} /></button>
                        <span className="w-8 text-center text-lg">{file.copies}</span>
                        <button onClick={() => changeFileCopies(file.id, file.copies + 1)} className="bg-grey-16 flex h-7 w-7 shrink-0 items-center justify-center rounded-full backdrop-blur-sm disabled:opacity-50"><Icon type="plus" size={12} /></button>
                      </div>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); removeFile(file.id); }} className="ml-3 text-red-500 hover:text-red-700 disabled:opacity-50"><Icon type="trash" size={28} /></button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className={`flex w-full flex-col gap-4 transition-opacity duration-300 ${!selectedFile ? 'opacity-40' : 'opacity-100'}`}>
          <div className={!selectedFile ? 'pointer-events-none' : ''}>
            {showColorSelection && (
              <div className="bg-grey-16 mb-4 flex flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
                <h3 className="text-2xl">{t('offer.modal.сolorized.title')}</h3>
                <div className="flex flex-row gap-3">
                  <div
                    className={`bg-grey-32 flex h-28 w-[242px] flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${selectedFile?.color === PrintColor.bw ? 'ring-2 ring-white' : ''} ${isColorLocked && selectedFile?.color !== PrintColor.bw ? 'hidden' : ''} ${isColorLocked ? 'cursor-default' : 'cursor-pointer'}`}
                    onClick={() => !isColorLocked && updateFileOption(selectedFileId!, { color: PrintColor.bw })}
                  >
                    <h4 className="text-regular font-normal">{t('offer.modal.сolorized.bw')}</h4>
                    <div className="flex flex-row justify-end"><div className={`h-9 w-9 rounded-full ${selectedFile?.color === PrintColor.bw ? 'bg-white' : 'bg-grey-16'}`} /></div>
                  </div>
                  <div
                    className={`bg-grey-32 flex h-28 w-[242px] flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${selectedFile?.color === PrintColor.color ? 'ring-2 ring-white' : ''} ${isColorLocked && selectedFile?.color !== PrintColor.color ? 'hidden' : ''} ${isColorLocked ? 'cursor-default' : 'cursor-pointer'}`}
                    onClick={() => !isColorLocked && updateFileOption(selectedFileId!, { color: PrintColor.color })}
                  >
                    <h4 className="text-regular font-normal">{t('offer.modal.сolorized.color')}</h4>
                    <div className="flex flex-row justify-end"><div className={`h-9 w-9 rounded-full ${selectedFile?.color === PrintColor.color ? 'bg-white' : 'bg-grey-16'}`} /></div>
                  </div>
                </div>
              </div>
            )}

            {showDuplex && (
              <div className={`bg-grey-16 flex cursor-pointer items-center gap-3 rounded-2xl px-6 py-4 backdrop-blur-sm mb-4 ${selectedFile?.duplex ? 'ring-2 ring-white' : ''}`} onClick={() => updateFileOption(selectedFileId!, { duplex: !selectedFile?.duplex })}>
                <div className={`h-5 w-5 rounded-sm ${selectedFile?.duplex ? 'bg-white' : 'bg-grey-32'}`} />
                <label className="cursor-pointer text-lg">{t('offer.modal.duplex')}</label>
              </div>
            )}

            {getAvailableFormats.length > 0 && (
              <div className="bg-grey-16 flex flex-col gap-6 rounded-2xl px-6 py-5 backdrop-blur-sm">
                <h3 className="text-2xl">{t('offer.modal.format.title')}</h3>
                <div className="flex flex-row flex-wrap gap-3">
                  {getAvailableFormats.map((format) => (
                    <div key={format} className={`bg-grey-32 flex h-28 w-[242px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl px-5 py-4 backdrop-blur-sm ${selectedFile?.format === format ? 'ring-2 ring-white' : ''}`} onClick={() => updateFileOption(selectedFileId!, { format })}>
                      <h4 className="text-regular font-normal">{format}</h4>
                      <div className="flex flex-row justify-end"><div className={`h-9 w-9 rounded-full ${selectedFile?.format === format ? 'bg-white' : 'bg-grey-16'}`} /></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex w-full flex-col gap-4">
          <SumComponent sum={totalPrice} items={files.map((file) => ({ name: file.file.name, price: file.price * file.copies }))} />
          <Button color="primary" className="text-xl" onClick={handleOffer} disabled={files.length === 0}>
            {t('offer.modal.add_to_cart')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
