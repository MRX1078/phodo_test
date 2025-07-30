import { apiInstance } from '../instance';
import type { CalculatePriceRequest, PriceCalculation } from './types';

const pricesApi = {
  /**
   * Получить цену за единицу услуги
   * @param data - Параметры расчета
   */
  calculate: (data: CalculatePriceRequest): Promise<PriceCalculation> => {
    return apiInstance.post('/api/prices/calculate', data);
  },
};

export { pricesApi };
