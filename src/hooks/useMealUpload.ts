import { useState } from 'react';
import { MealApi } from '../api/meal.api';
import { FoodItem, MealCategory } from '../types';
import { uploadToCloudinary } from '../services/cloudinary.service';

interface UseMealUploadOptions {
  hostelNumber: string;
  mealTime: MealCategory | 'Morning' | 'Afternoon' | 'Evening';
  date: string;
  foodItems: FoodItem[];
  onSuccess: (message: string) => void;
  onError: (error: string) => void;
}

export const useMealUpload = () => {
  const [isLoading, setIsLoading] = useState(false);

  const uploadMeals = async ({
    hostelNumber,
    mealTime,
    date,
    foodItems,
    onSuccess,
    onError,
  }: UseMealUploadOptions) => {
    if (isLoading) return;

    // Filter out completely empty cards
    const activeItems = foodItems.filter(
      (item) => item.name.trim() !== '' || item.quantity.trim() !== '' || item.imageUri
    );

    if (activeItems.length === 0) {
      onError('Please add at least one meal item before uploading.');
      return;
    }

    // Validate incomplete cards
    const invalidItemIndex = activeItems.findIndex(
      (item) => !item.name.trim() || !item.quantity.trim() || !item.imageUri
    );

    if (invalidItemIndex !== -1) {
      onError(
        `Meal item #${invalidItemIndex + 1} is incomplete. Each card requires an image, food name, and quantity.`
      );
      return;
    }

    setIsLoading(true);
    try {
      const mealsWithCloudinaryUrls = await Promise.all(
        activeItems.map(async (f) => {
          const parsedQty = parseFloat(String(f.quantity).replace(/[^0-9.]/g, ''));
          const qtyNumber = !isNaN(parsedQty) && parsedQty > 0 ? parsedQty : 1;
          const imageUrl = await uploadToCloudinary(f.imageUri);

          return {
            food_name: f.name.trim(),
            quantity: qtyNumber,
            unit: (f.unit || 'kg').toLowerCase(),
            image_url: imageUrl,
          };
        })
      );

      const response = await MealApi.uploadMealRecord({
        hostel_id: hostelNumber,
        meal_time: mealTime,
        meals: mealsWithCloudinaryUrls,
      });

      onSuccess(response.message || "Today's food details updated successfully!");
    } catch (err: any) {
      onError(err.message || 'Failed to upload meal details. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    uploadMeals,
    isLoading,
  };
};
