import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, ScrollView, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../src/theme';
import { DateSelector, DateItem } from '../../src/components/DateSelector';
import { HostelInfoCard } from '../../src/components/HostelInfoCard';
import { MealTimeFilter, MealTimeType } from '../../src/components/MealTimeFilter';
import { MenuAccordionList, MealMenuCategory } from '../../src/components/MenuAccordionList';
import { EmptyState } from '../../src/components/EmptyState';
import { ChefStatus, HostelInfo } from '../../src/types';
import { MealApi } from '../../src/api/meal.api';
import { transformScheduledMealsToCategories } from '../../src/utils/menuTransformer';
import { useChefStore } from '../../src/store/useChefStore';

export default function MenuScreen() {
    const { showToast } = useChefStore();
    const [selectedMeal, setSelectedMeal] = useState<MealTimeType>('Morning');
    const [chefStatus, setChefStatus] = useState<ChefStatus>('On Duty');
    const [hostelInfo, setHostelInfo] = useState<HostelInfo>({
        hostelNumber: 'Hostel 3 (Block B)',
        capacity: 250,
    });

    const getTodayDateString = (): string => {
        const d = new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const [selectedDateStr, setSelectedDateStr] = useState<string>(getTodayDateString());
    const [menuCategories, setMenuCategories] = useState<MealMenuCategory[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const fetchScheduledMenu = useCallback(async () => {
        setIsLoading(true);
        try {
            const records = await MealApi.getScheduledMeals({
                hostel_id: hostelInfo.hostelNumber || 'Hostel 3 (Block B)',
                date: selectedDateStr,
            });

            const categories = transformScheduledMealsToCategories(records, selectedDateStr);
            setMenuCategories(categories);
        } catch (err: unknown) {
            const errorMessage =
                err instanceof Error ? err.message : 'Failed to fetch scheduled menu. Please try again.';
            showToast(errorMessage, 'error');
        } finally {
            setIsLoading(false);
        }
    }, [hostelInfo.hostelNumber, selectedDateStr, showToast]);

    useEffect(() => {
        fetchScheduledMenu();
    }, [fetchScheduledMenu]);

    const handleDateSelect = (dateItem: DateItem) => {
        const formattedDate = `${dateItem.year}-${String(dateItem.month + 1).padStart(2, '0')}-${String(dateItem.date).padStart(2, '0')}`;
        setSelectedDateStr(formattedDate);
    };

    const handleHostelUpdate = (updates: Partial<HostelInfo>) => {
        setHostelInfo((prev) => ({ ...prev, ...updates }));
    };

    const currentCategory = menuCategories.find((cat) => {
        if (selectedMeal === 'Morning') return cat.id === 'morning-menu' || cat.title.toLowerCase().includes('morning');
        if (selectedMeal === 'Afternoon') return cat.id === 'afternoon-menu' || cat.title.toLowerCase().includes('afternoon');
        if (selectedMeal === 'Evening') return cat.id === 'evening-menu' || cat.title.toLowerCase().includes('evening');
        return true;
    });

    const hasScheduledDishes = currentCategory && currentCategory.dishes && currentCategory.dishes.length > 0;

    return (
        <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Date Selector Component */}
                <DateSelector selectedDate={selectedDateStr} onDateSelect={handleDateSelect} />

                {/* Meal Time Filter (Morning, Afternoon, Evening) */}
                <MealTimeFilter
                    selectedMeal={selectedMeal}
                    onSelectMeal={setSelectedMeal}
                />

                {/* Scheduled Menu List or Loading / Empty States */}
                {isLoading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={Colors.primary} />
                    </View>
                ) : !hasScheduledDishes ? (
                    <View style={styles.emptyWrapper}>
                        <EmptyState
                            title="No Scheduled Menu"
                            subtitle={`No ${selectedMeal.toLowerCase()} meals scheduled for the selected date.`}
                        />
                    </View>
                ) : (
                    <MenuAccordionList menus={menuCategories} selectedMeal={selectedMeal} />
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
    topBarWrapper: {
        paddingHorizontal: Spacing.md,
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
        paddingVertical: Spacing.xxxl,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyWrapper: {
        paddingHorizontal: Spacing.md,
        marginVertical: Spacing.sm,
    },
});