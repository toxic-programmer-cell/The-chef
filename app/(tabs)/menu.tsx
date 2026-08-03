import React, { useState } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../src/theme';
import { DateSelector } from '../../src/components/DateSelector';
import { HostelInfoCard } from '../../src/components/HostelInfoCard';
import { MealTimeFilter } from '../../src/components/MealTimeFilter';
import { MenuAccordionList } from '../../src/components/MenuAccordionList';
import { ChefStatus, HostelInfo } from '../../src/types';

export default function MenuScreen() {
    const [chefStatus, setChefStatus] = useState<ChefStatus>('On Duty');
    const [hostelInfo, setHostelInfo] = useState<HostelInfo>({
        hostelNumber: 'Hostel 3 (Block B)',
        capacity: 250,
    });

    const handleToggleStatus = () => {
        setChefStatus((prev) => (prev === 'On Duty' ? 'Off Duty' : 'On Duty'));
    };

    const handleHostelUpdate = (updates: Partial<HostelInfo>) => {
        setHostelInfo((prev) => ({ ...prev, ...updates }));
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

                {/* Accordion List for Morning, Afternoon, Evening Menus */}
                <MenuAccordionList />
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
});