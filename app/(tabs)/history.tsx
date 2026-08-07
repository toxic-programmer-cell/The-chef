import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  ActivityIndicator,
  RefreshControl,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../src/theme';
import { DateSelector, DateItem } from '../../src/components/DateSelector';
import { MealTimeFilter, MealTimeType } from '../../src/components/MealTimeFilter';
import { HistoryAccordionList, HistoryGroup } from '../../src/components/HistoryAccordionList';
import { EmptyState } from '../../src/components/EmptyState';
import { MealApi } from '../../src/api/meal.api';
import { useChefStore } from '../../src/store/useChefStore';
import {
  transformBackendRecordsToHistoryGroups,
} from '../../src/utils/historyTransformer';
import {
  ChefHistoryMealItem,
  ChefHistoryResponse,
  ChefHistorySummary,
} from '../../src/api/types';

export default function HistoryScreen() {
  const { showToast } = useChefStore();

  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined);
  const [selectedMeal, setSelectedMeal] = useState<MealTimeType | undefined>(undefined);

  const [rawMeals, setRawMeals] = useState<ChefHistoryMealItem[]>([]);
  // Preserve summary, feedbacks, and scheduled response structures for future use
  const [historyOverview, setHistoryOverview] = useState<{
    summary?: ChefHistorySummary;
    feedbacks?: any[];
    scheduled?: any[];
  }>({});

  const [historyGroups, setHistoryGroups] = useState<HistoryGroup[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const applyFrontendFiltersAndTransform = useCallback(
    (meals: ChefHistoryMealItem[], dateFilter?: string, mealTimeFilter?: MealTimeType) => {
      let filtered = meals;

      if (dateFilter) {
        filtered = filtered.filter((item) => {
          const itemDateStr = (item.meal_date || item.mealDate || item.date || item.created_at || item.createdAt || '').split('T')[0];
          return itemDateStr === dateFilter;
        });
      }

      if (mealTimeFilter) {
        filtered = filtered.filter((item) => {
          const itemMealTime = (item.meal_time || item.mealTime || '').toLowerCase();
          return itemMealTime === mealTimeFilter.toLowerCase();
        });
      }

      const groups = transformBackendRecordsToHistoryGroups(filtered);
      setHistoryGroups(groups);
    },
    []
  );

  const fetchHistory = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setErrorMessage(null);

      try {
        const response: ChefHistoryResponse = await MealApi.getMealHistory();

        setHistoryOverview({
          summary: response.summary,
          feedbacks: response.feedbacks,
          scheduled: response.scheduled,
        });

        const meals = response.meals || [];
        setRawMeals(meals);
        applyFrontendFiltersAndTransform(meals, selectedDate, selectedMeal);
      } catch (error: unknown) {
        const msg =
          error instanceof Error
            ? error.message
            : 'Unable to connect to server. Please verify network.';
        setErrorMessage(msg);
        showToast(msg, 'error');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [applyFrontendFiltersAndTransform, selectedDate, selectedMeal, showToast]
  );

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  useEffect(() => {
    applyFrontendFiltersAndTransform(rawMeals, selectedDate, selectedMeal);
  }, [rawMeals, selectedDate, selectedMeal, applyFrontendFiltersAndTransform]);

  const handleDateSelect = (item: DateItem) => {
    const monthStr = String(item.month + 1).padStart(2, '0');
    const dateStr = String(item.date).padStart(2, '0');
    const formattedDate = `${item.year}-${monthStr}-${dateStr}`;

    setSelectedDate((prev) => (prev === formattedDate ? undefined : formattedDate));
  };

  const handleMealSelect = (meal: MealTimeType) => {
    setSelectedMeal((prev) => (prev === meal ? undefined : meal));
  };

  const handleRefresh = () => {
    fetchHistory(true);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
      >
        {/* Date Selector Component */}
        <DateSelector selectedDate={selectedDate} onDateSelect={handleDateSelect} />

        {/* Meal Time Filter (Morning, Afternoon, Evening) */}
        <MealTimeFilter
          selectedMeal={selectedMeal}
          onSelectMeal={handleMealSelect}
        />

        {/* Loading Indicator */}
        {isLoading && !isRefreshing && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.loadingText}>Loading history records...</Text>
          </View>
        )}

        {/* Expandable History Accordion List */}
        {!isLoading && historyGroups.length > 0 && (
          <HistoryAccordionList groups={historyGroups} />
        )}

        {/* Empty State Fallback */}
        {!isLoading && historyGroups.length === 0 && (
          <EmptyState
            title="No Food Records Found"
            subtitle={
              errorMessage
                ? errorMessage
                : 'No uploaded meal history records match your selected date or meal filter.'
            }
          />
        )}
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
  },
  scrollContent: {
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl + 8,
  },
  loadingContainer: {
    paddingVertical: Spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  loadingText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});