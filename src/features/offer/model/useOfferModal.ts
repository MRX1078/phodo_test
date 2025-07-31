import { useState, useEffect, useCallback, useMemo } from 'react';
import { servicesApi, filesApi } from '@shared/api';
import {
  ServiceType,
  PrintColor,
  DocumentFormat,
  PhototFormat,
  PolaroidFormat,
  PhotoIdFormat,
  ScanFormat,
  CopyFormat,
  FileData,
  Parameters,
} from '@shared/types';
import { CalculateServiceRequest } from '@shared/api/services/types';
export interface UploadedFile {
  id: number;
  file: File;
  copies: number;
  pagesCount?: number;
  uploading: boolean;
  error?: string;
  url?: string;
}

interface UseOfferModalProps {
  service: ServiceType;
  machineId: number;
}

export const useOfferModal = ({ service, machineId }: UseOfferModalProps) => {
  const [selectedColor, setSelectedColor] = useState<PrintColor | undefined>(undefined);
  const [selectedFormat, setSelectedFormat] = useState<
    | DocumentFormat
    | PhototFormat
    | PolaroidFormat
    | PhotoIdFormat
    | ScanFormat
    | CopyFormat
    | undefined
  >(undefined);
  const [duplex, setDuplex] = useState<boolean>(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [priceDetails, setPriceDetails] = useState<any>(null);
  const [filePrices, setFilePrices] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  // Загружаем файлы на сервер
  const uploadFiles = useCallback(async (filesToUpload: File[]) => {
    const newFiles: UploadedFile[] = filesToUpload.map((file) => ({
      id: Date.now() + Math.random(), // временный ID
      file,
      copies: 1,
      uploading: true,
    }));

    setFiles((prevFiles) => [...prevFiles, ...newFiles]);

    try {
      const response = await filesApi.upload(filesToUpload);
      console.log(response);
      if (response.status === 'success') {
        setFiles((prevFiles) =>
          prevFiles.map((file) => {
            const uploadedFile = response.data.find(
              (f) => f.original_filename === file.file.name,
            );

            if (uploadedFile) {
              return {
                ...file,
                id: uploadedFile.file_id,
                pagesCount: uploadedFile.pages_count,
                uploading: false,
                url: uploadedFile.preview_pdf_url,
              };
            }
            return file;
          }),
        );
      } else {
        throw new Error(response.details || 'File upload failed');
      }
    } catch (err) {
      setFiles((prevFiles) =>
        prevFiles.map((file) => {
          if (newFiles.some((f) => f.id === file.id)) {
            return {
              ...file,
              uploading: false,
              error: 'Upload failed',
            };
          }
          return file;
        }),
      );
      setError('File upload error');
    }
  }, []);

  // Функция для добавления файлов
  const addFiles = useCallback(
    (newFiles: File[]) => {
      // Фильтруем уже загруженные файлы
      const existingFiles = files.map((f) => f.file.name);
      const filesToUpload = newFiles.filter((file) => !existingFiles.includes(file.name));

      if (filesToUpload.length > 0) {
        uploadFiles(filesToUpload);
      }
    },
    [files, uploadFiles],
  );

  // Функция для изменения количества копий
  const changeFileCopies = useCallback((id: number, copies: number) => {
    setFiles((prevFiles) =>
      prevFiles.map((file) => (file.id === id ? { ...file, copies } : file)),
    );
  }, []);

  // Функция для удаления файла
  const removeFile = useCallback((id: number) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.id !== id));
  }, []);
  const clearState = () => {
    setSelectedColor(undefined);
    setSelectedFormat(undefined);
    setDuplex(false);
    setFiles([]);
    setTotalPrice(0);
    setPriceDetails(null);
    setLoading(false);
    setError(null);
  };
  // Расчет стоимости при изменении параметров
  useEffect(() => {
    const calculateService = async () => {
      // Проверяем необходимые условия для расчета
      if (!selectedColor || !selectedFormat || files.length === 0) {
        setTotalPrice(0);
        return;
      }

      // Проверяем что все файлы загружены
      if (files.some((f) => f.uploading || !f.pagesCount || f.error)) {
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Формируем данные для запроса
        const requestData: CalculateServiceRequest = {
          machine_id: machineId,
          service_type: service,
          files: files.map((file) => ({
            file_id: file.id.toString(),
            pages: 'all', // или можно указать конкретные страницы
            total_pages: file.pagesCount || 0,
            copies: file.copies,
            parameters: {
              format: selectedFormat,
              color: selectedColor,
              duplex,
            },
          })),
        };

        const response = await servicesApi.calculate(requestData);

        if (response.status === 'success') {
          setTotalPrice(response.data.total_price);
          setPriceDetails(response.data);
          const newFilePrices = { ...filePrices };
          response.data.files.forEach((file) => {
            newFilePrices[file.file_id] = file.total_price;
          });
          setFilePrices(newFilePrices);
        } else {
          setError(response.details || 'Failed to calculate price');
        }
      } catch (err) {
        setError('Error calculating price');
        console.error('Price calculation error:', err);
      } finally {
        setLoading(false);
      }
    };

    calculateService();
  }, [files, selectedColor, selectedFormat, duplex, machineId, service]);

  // Формируем данные для корзины
  const getCartData = useCallback(() => {
    return {
      service,
      machineId,
      files: files.map((file) => ({
        file_id: file.file.name,
        pages: 'all',
        total_pages: file.pagesCount || 0,
        copies: file.copies,
        parameters: {
          format: selectedFormat!,
          color: selectedColor!,
          duplex,
        },
      })),
      totalPrice,
      priceDetails,
    };
  }, [
    files,
    selectedColor,
    selectedFormat,
    duplex,
    totalPrice,
    priceDetails,
    service,
    machineId,
  ]);

  return {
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
    error,
    getCartData,
    clearState,
    filePrices,
    priceDetails,
  };
};
