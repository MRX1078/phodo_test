import { apiInstance } from '../instance';
import type {
  CalculateOrderRequest,
  CreateOrderRequest,
  OrderCalculation,
  Order,
} from './types';

const ordersApi = {
  /**
   * Рассчитать стоимость заказа
   * @param data - Параметры расчета
   */
  calculate: (data: CalculateOrderRequest): Promise<OrderCalculation> => {
    return apiInstance.post('/api/orders/calculate', data);
  },

  /**
   * Создать новый заказ (с аппарата)
   * @param data - Данные для создания заказа
   */
  createFromMachine: (data: CreateOrderRequest): Promise<Order> => {
    return apiInstance.post('/api/orders/create-from-machine', data);
  },

  imitatePay: (data: string): Promise<{}> => {
    return apiInstance.post(`/api/orders/test-pay-from-machine?order_number=${data}`);
  },
};

export { ordersApi };
