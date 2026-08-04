import { useState, useEffect, useCallback } from 'react';
import { MealApi } from '../api/meal.api';
import { HistoryGroup } from '../components/HistoryAccordionList';

interface UseMealHistoryParams {
  date?: string;
  mealTime?: string;
  hostel?: string;
  search?: string;
}

export const useMealHistory = (params: UseMealHistoryParams = {}) => {
  const [historyGroups, setHistoryGroups] = useState<HistoryGroup[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);

    try {
      const data = await MealApi.getMealHistory(params);
      setHistoryGroups(data.data || []);
    } catch (err: any) {
      setError(err.message || 'Failed to load meal history.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [params.date, params.mealTime, params.hostel, params.search]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const onRefresh = useCallback(() => {
    fetchHistory(true);
  }, [fetchHistory]);

  return {
    historyGroups,
    isLoading,
    isRefreshing,
    error,
    refetch: fetchHistory,
    onRefresh,
  };
};
