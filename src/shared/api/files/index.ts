import { apiInstance } from '../instance';
import type { FileInfo, FileUploadResponse } from './types';

const filesApi = {
  /**
   * Загрузка файла
   * @param file - Файл для загрузки
   */
  upload: (files: File[]): Promise<FileUploadResponse> => {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }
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
