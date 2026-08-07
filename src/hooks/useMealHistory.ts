import { useState, useEffect, useCallback } from 'react';
import { MealApi } from '../api/meal.api';
import { HistoryGroup } from '../components/HistoryAccordionList';
import { transformBackendRecordsToHistoryGroups } from '../utils/historyTransformer';
import { ChefHistoryMealItem, ChefHistorySummary } from '../api/types';

interface UseMealHistoryParams {
  date?: string;
  mealTime?: string;
  hostel?: string;
  search?: string;
}

export const useMealHistory = (params: UseMealHistoryParams = {}) => {
  const [rawMeals, setRawMeals] = useState<ChefHistoryMealItem[]>([]);
  const [historyGroups, setHistoryGroups] = useState<HistoryGroup[]>([]);
  const [summary, setSummary] = useState<ChefHistorySummary | undefined>(undefined);
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [scheduled, setScheduled] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const applyFiltering = useCallback(
    (meals: ChefHistoryMealItem[]) => {
      let filtered = meals;

      if (params.date) {
        filtered = filtered.filter((item) => {
          const itemDateStr = (item.meal_date || item.mealDate || item.date || item.created_at || item.createdAt || '').split('T')[0];
          return itemDateStr === params.date;
        });
      }

      if (params.mealTime) {
        filtered = filtered.filter((item) => {
          const itemMealTime = (item.meal_time || item.mealTime || '').toLowerCase();
          return itemMealTime === params.mealTime?.toLowerCase();
        });
      }

      const groups = transformBackendRecordsToHistoryGroups(filtered);
      setHistoryGroups(groups);
    },
    [params.date, params.mealTime]
  );

  const fetchHistory = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);

    try {
      const response = await MealApi.getMealHistory();
      setSummary(response.summary);
      setFeedbacks(response.feedbacks || []);
      setScheduled(response.scheduled || []);

      const meals = response.meals || [];
      setRawMeals(meals);
      applyFiltering(meals);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to load meal history.';
      setError(msg);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [applyFiltering]);

  useEffect(() => {
    applyFiltering(rawMeals);
  }, [rawMeals, applyFiltering]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const onRefresh = useCallback(() => {
    fetchHistory(true);
  }, [fetchHistory]);

  return {
    historyGroups,
    summary,
    feedbacks,
    scheduled,
    isLoading,
    isRefreshing,
    error,
    refetch: fetchHistory,
    onRefresh,
  };
};
