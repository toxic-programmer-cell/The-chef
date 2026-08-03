import React, { useState } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../src/theme';
import { DateSelector } from '../../src/components/DateSelector';
import { MealTimeFilter } from '../../src/components/MealTimeFilter';
import { HistoryAccordionList } from '../../src/components/HistoryAccordionList';
import { ChefStatus } from '../../src/types';

export default function HistoryScreen() {
  const [chefStatus, setChefStatus] = useState<ChefStatus>('On Duty');

  const handleToggleStatus = () => {
    setChefStatus((prev) => (prev === 'On Duty' ? 'Off Duty' : 'On Duty'));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Selector Component */}
        <DateSelector />

        {/* Meal Time Filter (Morning, Afternoon, Evening) */}
        <MealTimeFilter />

        {/* Expandable History Accordion List */}
        <HistoryAccordionList />
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
  },
  // topBarWrapper: {
  //   paddingHorizontal: Spacing.md,
  // },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
  },
  scrollContent: {
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl + 8,
  },
});