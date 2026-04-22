import api from './api';

export const checkout = async () => {
  const response = await api.post('/orders/checkout');
  return response.data;
};

export const fetchMyOrders = async () => {
  const response = await api.get('/orders/my-orders');
  return response.data;
};

export const fetchAllOrders = async () => {
  const response = await api.get('/admin/orders');
  return response.data;
};

export const acceptOrder = async (orderId) => {
  const response = await api.patch(`/admin/orders/${orderId}/accept`);
  return response.data;
};

export const updateOrderStatus = async (orderId, status) => {
  const response = await api.patch(`/admin/orders/${orderId}/status`, { status });
  return response.data;
};
