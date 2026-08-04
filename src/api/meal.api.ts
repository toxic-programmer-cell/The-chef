import { apiClient } from './client';
import {
  MealUploadRequest,
  MealUploadResponse,
  HistoryQueryParams,
} from './types';
import { Platform } from 'react-native';

export const MealApi = {
  uploadMealRecord: async (
    payload: MealUploadRequest
  ): Promise<MealUploadResponse> => {
    const formData = new FormData();

    formData.append('hostelId', payload.hostelId);
    formData.append('mealTime', payload.mealTime);
    formData.append('date', payload.date);

    const foodsMetadata: { name: string; quantity: number; unit: string; image: string }[] = [];

    payload.foods.forEach((item, index) => {
      const parsedQty = parseInt(String(item.quantity).replace(/[^0-9]/g, ''), 10);
      const qtyNumber = !isNaN(parsedQty) && parsedQty > 0 ? parsedQty : 1;

      const extension = item.imageUri
        ? item.imageUri.split('.').pop()?.toLowerCase() || 'jpg'
        : 'jpg';
      const fileName = `meal_item_${index}_${Date.now()}.${extension}`;

      foodsMetadata.push({
        name: item.name.trim(),
        quantity: qtyNumber,
        unit: (item.unit || 'kg').toLowerCase(),
        image: item.imageUri ? `/uploads/${fileName}` : '',
      });

      if (item.imageUri) {
        const uri =
          Platform.OS === 'android'
            ? item.imageUri
            : item.imageUri.replace('file://', '');

        const mimeType = `image/${extension === 'png' ? 'png' : extension === 'webp' ? 'webp' : 'jpeg'
          }`;

        formData.append('images', {
          uri,
          name: fileName,
          type: mimeType,
        } as any);
      }
    });

    formData.append('foods', JSON.stringify(foodsMetadata));

    const response = await apiClient.post<MealUploadResponse>(
      '/chef/meals',
      formData
    );

    return response.data;
  },

  getMealHistory: async (
    params: HistoryQueryParams = {}
  ): Promise<{ data: any[]; pagination?: any }> => {
    const response = await apiClient.get('/chef/meals', { params });

    if (Array.isArray(response.data)) {
      return { data: response.data };
    }
    return {
      data: response.data.data || [],
      pagination: response.data.pagination,
    };
  },

  updateChefMealRecord: async (
    id: string,
    updates: { foodName?: string; quantity?: number; unit?: string; imageUrl?: string; status?: string }
  ): Promise<any> => {
    const response = await apiClient.put(`/chef/meals/${id}`, updates);
    return response.data;
  },

  deleteChefMealRecord: async (id: string): Promise<any> => {
    const response = await apiClient.delete(`/chef/meals/${id}`);
    return response.data;
  },
};
