import { apiInstance } from '../instance';
import type { CalculateServiceRequest, ServiceCalculation } from './types';

const servicesApi = {
  /**
   * Рассчитать стоимость услуги
   * @param data - Параметры расчета
   */
  calculate: (data: CalculateServiceRequest): Promise<ServiceCalculation> => {
    return apiInstance.post('/api/services/calculate', data);
  },
};

export { servicesApi };
