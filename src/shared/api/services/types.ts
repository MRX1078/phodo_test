import {
  SuccessResponse,
  ErrorResponse,
  ServiceType,
  FileData,
} from '@shared/types';

interface ServiceCalculationData {
  total_price: number;
  files: Array<{
    file_id: number;
    total_price: number;
    price_per_unit: number;
  }>;
  filename: string;
  price: number;
}
export type ServiceCalculation = SuccessResponse<ServiceCalculationData> | ErrorResponse;
export interface CalculateServiceRequest {
  machine_id: number;
  service_type: ServiceType;
  files: Array<FileData>;
}
