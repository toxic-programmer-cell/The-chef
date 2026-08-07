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

export interface CookedMealItem {
  food_name: string;
  quantity: number;
  unit: string;
  image_url: string;
}

export interface CookedMealsUploadRequest {
  hostel_id: string;
  meal_time: string;
  meals: CookedMealItem[];
}

export type MealUploadRequest = CookedMealsUploadRequest;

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

export interface ChefHistorySummary {
  totalMealsUploaded: number;
  totalFeedbacksReceived: number;
  activeHostelsCount: number;
}

export interface ChefHistoryMealItem {
  id: string;
  hostel_id?: string;
  hostelId?: string;
  meal_time?: string;
  mealTime?: string;
  food_name?: string;
  foodName?: string;
  name?: string;
  quantity: number | string;
  unit: string;
  status?: string;
  meal_date?: string;
  mealDate?: string;
  date?: string;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
  image_url?: string;
  imageUrl?: string;
  image?: string;
}

export interface ChefHistoryResponse {
  success: boolean;
  summary?: ChefHistorySummary;
  meals: ChefHistoryMealItem[];
  feedbacks?: any[];
  scheduled?: any[];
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

