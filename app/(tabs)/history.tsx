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
  BackendMealRecord,
} from '../../src/utils/historyTransformer';

const getTodayFormattedDate = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const date = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${date}`;
};

export default function HistoryScreen() {
  const { showToast } = useChefStore();

  const [selectedDate, setSelectedDate] = useState<string | undefined>(getTodayFormattedDate());
  const [selectedMeal, setSelectedMeal] = useState<MealTimeType | undefined>(undefined);

  const [rawRecords, setRawRecords] = useState<BackendMealRecord[]>([]);
  const [historyGroups, setHistoryGroups] = useState<HistoryGroup[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchHistory = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setErrorMessage(null);

      try {
        const response = await MealApi.getMealHistory({
          date: selectedDate,
          mealTime: selectedMeal,
          page: 1,
          limit: 50,
          sortBy: 'created_at',
        });

        const records: BackendMealRecord[] = response.data || [];
        setRawRecords(records);
        const transformedGroups = transformBackendRecordsToHistoryGroups(records);
        setHistoryGroups(transformedGroups);
      } catch (error: any) {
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
    [selectedDate, selectedMeal, showToast]
  );

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  console.log(historyGroups);

  const handleDateSelect = (item: DateItem) => {
    const monthStr = String(item.month + 1).padStart(2, '0');
    const dateStr = String(item.date).padStart(2, '0');
    const formattedDate = `${item.year}-${monthStr}-${dateStr}`;

    setSelectedDate(formattedDate);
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
        <DateSelector onDateSelect={handleDateSelect} />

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