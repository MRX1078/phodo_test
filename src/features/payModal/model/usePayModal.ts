import { useState, useEffect, useRef } from 'react';
import { ordersApi } from '@shared/api/orders';
import { ServiceType, FileData } from '@shared/types';
import { CreateOrderRequest } from '@shared/api/orders/types';

interface CartItem {
  id: number;
  service: ServiceType;
  machineId: number;
  files: FileData[];
  totalPrice: number;
  priceDetails: any;
}

export const usePayModal = () => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [step, setStep] = useState(1);
  const [lastQR, setLastQr] = useState('');
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'success' | 'failed'>(
    'pending',
  );
  const wsRef = useRef<WebSocket | null>(null);

  // Сохраняем корзину в localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Обработка WebSocket соединения
  useEffect(() => {
    if (!orderNumber) return;

    const wsUrl = `ws://147.45.253.27/api/orders-ws/${orderNumber}`;
    wsRef.current = new WebSocket(wsUrl);

    wsRef.current.onopen = () => {
      console.log('WebSocket connected');
      setPaymentStatus('pending');
    };

    wsRef.current.onmessage = (event) => {
      console.log(event);
      try {
        const data = JSON.parse(event.data);

        if (data.qr_string) {
          setLastQr(data.qr_string);
          console.log(data.qr_string);
          setStep(4);
        }

        // Если есть статус оплаты
        if (data.status === 'success') {
          setPaymentStatus('success');
        } else if (data.status === 'failed') {
          setPaymentStatus('failed');
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    wsRef.current.onerror = (error) => {
      console.error('WebSocket error:', error);
      setPaymentStatus('failed');
    };

    wsRef.current.onclose = () => {
      console.log('WebSocket closed');
    };

    return () => {
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        wsRef.current.close();
      }
    };
  }, [orderNumber]);

  const handleCreateOrder = async () => {
    if (cart.length === 0) {
      alert('Корзина пуста');
      return;
    }

    const requestData: CreateOrderRequest = {
      machine_id: cart[0].machineId,
      services: cart.map((item) => ({
        service_type: item.service,
        files: item.files.map((file) => ({
          file_id: file.file_id,
          pages: file.pages,
          total_pages: file.total_pages,
          copies: file.copies,
          parameters: { ...file.parameters },
        })),
      })),
    };

    try {
      const response = await ordersApi.createFromMachine(requestData);

      if (response.status === 'success') {
        // Очищаем корзину
        setCart([]);

        // Сохраняем номер заказа для WebSocket
        setOrderNumber(response.data.order_number);

        // Переходим к шагу оплаты
        setStep(2);
        setPaymentStatus('pending');

        return {
          success: true,
          order: response.data,
          orderNumber: response.data.order_number,
          message: 'Заказ успешно создан!',
        };
      } else {
        return {
          success: false,
          message: response.details || 'Ошибка при создании заказа',
        };
      }
    } catch (error) {
      console.error('Order creation error:', error);
      return {
        success: false,
        message: 'Сетевая ошибка при создании заказа',
      };
    }
  };

  const handleImitationPay = async (order_number: string) => {
    try {
      await ordersApi.imitatePay(order_number);
    } catch (e) {
      console.log(e);
    }
  };

  return {
    handleCreateOrder,
    handleImitationPay,
    cart,
    setCart,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    step,
    setStep,
    lastQR,
    orderNumber,
    paymentStatus,
  };
};
