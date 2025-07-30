import { apiInstance } from '../instance';
import type { FileInfo, FileUploadResponse } from './types';

const filesApi = {
  /**
   * Загрузка файла
   * @param file - Файл для загрузки
   */
  upload: (file: File): Promise<FileUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);

    return apiInstance.post('/api/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  /**
   * Получение информации о файле
   * @param fileId - ID файла
   */
  getInfo: (fileId: string): Promise<FileInfo> => {
    return apiInstance.get(`/api/files/${fileId}`);
  },

  /**
   * Получение файлов пользователя
   */
  getUserFiles: (): Promise<FileInfo[]> => {
    return apiInstance.get('/api/files');
  },
};

export { filesApi };
