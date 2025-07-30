import { useState, useEffect, useCallback, useMemo } from 'react';
import { pricesApi, filesApi } from '@shared/api';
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
import { CalculatePriceRequest } from '@shared/api/prices/types';
export interface UploadedFile {
  id: number;
  file: File;
  copies: number;
  pagesCount?: number;
  uploading: boolean;
  error?: string;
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
  const [pricePerPage, setPricePerPage] = useState<number>(0);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Рассчитываем общее количество страниц
  const totalPages = useMemo(() => {
    return files.reduce((sum, file) => {
      if (file.pagesCount) {
        return sum + file.pagesCount * file.copies;
      }
      return sum;
    }, 0);
  }, [files]);

  // Загружаем файлы на сервер
  const uploadFiles = useCallback(async (filesToUpload: File[]) => {
    const newFiles: UploadedFile[] = filesToUpload.map((file) => ({
      id: Date.now(), // временный ID
      file,
      copies: 1,
      uploading: true,
    }));

    setFiles((prevFiles) => [...prevFiles, ...newFiles]);

    try {
      const response = await filesApi.upload(filesToUpload);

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

  // Расчет стоимости при изменении параметров
  useEffect(() => {
    const calculatePrice = async () => {
      if (!selectedColor || !selectedFormat || totalPages === 0) {
        setTotalPrice(0);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const request: CalculatePriceRequest = {
          machine_id: machineId,
          service_type: service,
          format: selectedFormat,
          color: selectedColor,
          duplex,
          total_pages: totalPages,
        };

        const response = await pricesApi.calculate(request);

        if (response.status === 'success') {
          setPricePerPage(response.data.price_per_page);
          setTotalPrice(response.data.price_per_page * totalPages);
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

    calculatePrice();
  }, [selectedColor, selectedFormat, duplex, totalPages, machineId, service]);

  // Формируем данные для корзины
  const getCartData = useCallback(() => {
    return files.map(
      (file) =>
        ({
          file_id: file.id,
          pages: 'all', // или можно указать конкретные страницы
          total_pages: file.pagesCount || 0,
          copies: file.copies,
          parameters: {
            format: selectedFormat!,
            color: selectedColor!,
            duplex,
          },
        }) as FileData,
    );
  }, [files, selectedColor, selectedFormat, duplex]);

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
    totalPages,
    pricePerPage,
    totalPrice,
    loading,
    error,
    getCartData,
  };
};
