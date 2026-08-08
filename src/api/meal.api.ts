import { apiClient } from './client';
import {
  MealUploadRequest,
  MealUploadResponse,
  HistoryQueryParams,
  ChefHistoryResponse,
} from './types';
import { Platform } from 'react-native';

export const MealApi = {
  /**
   * Uploads cooked meal records to backend POST /chef/meals/upload
   */
  uploadMealRecord: async (
    payload: MealUploadRequest
  ): Promise<MealUploadResponse> => {
    const response = await apiClient.post<MealUploadResponse>(
      '/chef/meals/upload',
      payload
    );

    return response.data;
  },

  /**
   * Fetches scheduled menu for a hostel and optional date from GET /chef/scheduled-meals
   */
  getScheduledMeals: async (params?: { hostel_id?: string; date?: string }): Promise<any[]> => {
    const response = await apiClient.get('/chef/scheduled-meals', { params });
    if (Array.isArray(response.data)) {
      return response.data;
    }
    return (
      response.data?.data ||
      response.data?.meals ||
      response.data?.scheduledMeals ||
      response.data?.scheduled ||
      response.data?.records ||
      []
    );
  },

  /**
   * Fetches detailed chef history overview (summary, meals, feedbacks, scheduled) from GET /chef/history
   */
  getMealHistory: async (): Promise<ChefHistoryResponse> => {
    const response = await apiClient.get<ChefHistoryResponse>('/chef/history');
    return {
      success: response.data?.success ?? true,
      summary: response.data?.summary || {
        totalMealsUploaded: 0,
        totalFeedbacksReceived: 0,
        activeHostelsCount: 0,
      },
      meals: Array.isArray(response.data?.meals) ? response.data.meals : [],
      feedbacks: response.data?.feedbacks || [],
      scheduled: response.data?.scheduled || [],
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
