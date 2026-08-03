import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../src/theme';
// import { TopBar } from '../../src/components/TopBar';
import { DateSelector } from '../../src/components/DateSelector';
import { MealTimeFilter } from '../../src/components/MealTimeFilter';
import { HostelInfoCard } from '../../src/components/HostelInfoCard';
import { FoodUploadCard } from '../../src/components/FoodUploadCard';
import { AddFoodButton } from '../../src/components/AddFoodButton';
import { PrimaryButton } from '../../src/components/PrimaryButton';
// import { BottomNavigation } from '../../src/components/BottomNavigation';
import { ChefStatus, HostelInfo, FoodItem } from '../../src/types';

export default function HomeScreen() {
  const [chefStatus, setChefStatus] = useState<ChefStatus>('On Duty');
  const [hostelInfo, setHostelInfo] = useState<HostelInfo>({
    hostelNumber: 'Hostel 3 (Block B)',
    capacity: 250,
  });

  const [foodItems, setFoodItems] = useState<FoodItem[]>([
    { id: '1', itemNumber: 1, name: '', quantity: '', imageUri: undefined },
    { id: '2', itemNumber: 2, name: '', quantity: '', imageUri: undefined },
    { id: '3', itemNumber: 3, name: '', quantity: '', imageUri: undefined },
    { id: '4', itemNumber: 4, name: '', quantity: '', imageUri: undefined }
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleToggleStatus = () => {
    setChefStatus((prev) => (prev === 'On Duty' ? 'Off Duty' : 'On Duty'));
  };

  const handleHostelUpdate = (updates: Partial<HostelInfo>) => {
    setHostelInfo((prev) => ({ ...prev, ...updates }));
  };

  const handleFoodItemUpdate = (id: string, updates: Partial<FoodItem>) => {
    setFoodItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const handleAddFoodItem = () => {
    const newItem: FoodItem = {
      id: Date.now().toString(),
      itemNumber: foodItems.length + 1,
      name: '',
      quantity: '',
      imageUri: undefined,
    };
    setFoodItems((prev) => [...prev, newItem]);
  };

  const handleDeleteFoodItem = (id: string) => {
    if (foodItems.length <= 1) {
      Alert.alert('Notice', 'At least one food item is required.');
      return;
    }
    setFoodItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdatePress = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      Alert.alert('Success', "Today's food details updated successfully!");
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Hostel Selector Dropdown Card */}
        <HostelInfoCard info={hostelInfo} onUpdate={handleHostelUpdate} />

        {/* Meal Time Filter (Morning, Afternoon, Evening) */}
        <MealTimeFilter />

        {/* 2-Column Responsive Food Upload Grid */}
        <View style={styles.gridContainer}>
          {foodItems.map((item) => (
            <View key={item.id} style={styles.gridColumn}>
              <FoodUploadCard
                item={item}
                canDelete={foodItems.length > 1}
                onUpdate={(updates) => handleFoodItemUpdate(item.id, updates)}
                onDelete={() => handleDeleteFoodItem(item.id)}
              />
            </View>
          ))}
        </View>

        {/* Add More Dashed Button */}
        <AddFoodButton onPress={handleAddFoodItem} />

        {/* Solid Primary Update Button */}
        <PrimaryButton
          title="Update"
          subtitle="Update today's food details"
          onPress={handleUpdatePress}
          isLoading={isSubmitting}
        />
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
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    rowGap: Spacing.md,
    marginVertical: Spacing.xs,
  },
  gridColumn: {
    width: '48.5%',
  },
});
