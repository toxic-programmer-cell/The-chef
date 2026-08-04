import { FoodItem, MealCategory } from '../types';

export interface ApiMealItem {
  name: string;
  quantity: string;
  unit?: string;
}

export interface SingleFoodPayload {
  name: string;
  quantity: string | number;
  unit?: string;
  imageUri?: string | null;
}

export interface MealUploadRequest {
  hostelId: string;
  mealTime: string;
  date: string;
  foods: SingleFoodPayload[];
}

export interface MealUploadResponse {
  success: boolean;
  message: string;
  data?: any;
  recordId?: string;
  timestamp?: string;
}

export interface HistoryQueryParams {
  date?: string;
  mealTime?: string;
  hostel?: string;
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
}

export interface HistoryGroupResponse {
  id: string;
  dateString: string;
  dishes: {
    id: string;
    name: string;
    quantity: string;
    unit?: string;
    imageUri: string;
  }[];
}

export interface HistoryPaginatedResponse {
  success: boolean;
  data: HistoryGroupResponse[];
  page: number;
  totalPages: number;
  totalRecords: number;
}

