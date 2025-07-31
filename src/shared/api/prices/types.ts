import { SuccessResponse, ErrorResponse, ServiceType, Parameters } from '@shared/types';

export interface CalculatePriceRequest extends Parameters {
  machine_id: number;
  service_type: ServiceType;
  total_pages: number;
}

export interface PriceCalculationData extends Parameters {
  id: number;
  machine_id: number;
  service_type: ServiceType;
  price_per_page: number;
}
export type PriceCalculation = SuccessResponse<PriceCalculationData> | ErrorResponse;
