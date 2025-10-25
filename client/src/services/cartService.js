import apiClient from './apiClient';

export const addToCart = async (userId, productId, quantity) => {
  try {
    const response = await apiClient.post('/cart/add', { userId, productId, quantity });
    return response.data;
  } catch (error) {
    console.error('Error adding to cart', error);
    throw error;
  }
};

export const getCart = async (userId) => {
  try {
    const response = await apiClient.get(`/cart/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error getting cart', error);
    throw error;
  }
};

export const removeFromCart = async (userId, productId) => {
  try {
    const response = await apiClient.post('/cart/remove', { userId, productId });
    return response.data;
  } catch (error) {
    console.error('Error removing from cart', error);
    throw error;
  }
};

export const updateCartQuantity = async (userId, productId, quantity) => {
  try {
    const response = await apiClient.post('/cart/update', { userId, productId, quantity });
    return response.data;
  } catch (error) {
    console.error('Error updating cart quantity', error);
    throw error;
  }
};
