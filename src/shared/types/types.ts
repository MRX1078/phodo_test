export enum DocumentFormat {
  'A4',
  'A5',
}
export enum PhototFormat {
  '10x15',
  '11x11',
  '11x20',
}
export enum PolaroidFormat {
  '10x10',
  '10x15',
  '11x11',
  '11x20',
}
export enum PhotoIdFormat {
  '3x4',
}
export enum PrintColor {
  "bw",
  "color",
}
export enum ServiceType {
  'document_print',
  'photo_print',
  'photo_id',
  'polaroid_print',
}

export interface SuccessResponse<T> {
  status: 'success';
  data: T;
  details: string;
}

// Базовый интерфейс для ответа с ошибкой
export interface ErrorResponse {
  status: 'error';
  error_code: string;
  data: {
    errors: Record<string, unknown>;
  };
  details: string;
}

export interface FileData {
  file_id: number;
  pages: string;
  total_pages: number;
  copies: number;
  parameters: Parameters;
}
export interface Parameters {
  format: DocumentFormat | PhototFormat | PolaroidFormat | PhotoIdFormat;
  color: PrintColor;
  duplex: boolean;
}
