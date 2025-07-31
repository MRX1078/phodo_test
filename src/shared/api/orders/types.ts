import { SuccessResponse, ErrorResponse, ServiceType, FileData } from '@shared/types';

interface OrderData {
  order_number: string;
  payload: string;
}
export type Order = SuccessResponse<OrderData> | ErrorResponse;
export interface CalculateOrderRequest {
  machine_id: number;
  services: Array<{ service_type: ServiceType; files: Array<FileData> }>;
}
export interface CreateOrderRequest {
  machine_id: number;
  services: Array<{ service_type: ServiceType; files: Array<FileData> }>;
  promo_code?: string;
}
export type OrderCalculation =
  | SuccessResponse<{
      total_price: number;
      files: Array<{ filename: string; price: number }>;
    }>
  | ErrorResponse;
