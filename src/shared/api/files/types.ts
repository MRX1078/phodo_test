// Базовый интерфейс для успешного ответа
import { ErrorResponse, SuccessResponse } from '@shared/types';

export interface FileInfoSmall {
  file_id: number;
  original_filename: string;
  pages_count: number;
  preview_pdf_url: string;
}

export interface FileInfoFull {
  id: number;
  original_name: string;
  pages_count: number;
  pcl_file_url: string;
  postscript_file_url: string;
  preview_pdf_url: string;
  size_bytes: number;
  uploaded_at: string;
}
export type FileUploadResponse = SuccessResponse<FileInfoSmall[]> | ErrorResponse;

export type FileInfo = SuccessResponse<FileInfoFull> | ErrorResponse;
