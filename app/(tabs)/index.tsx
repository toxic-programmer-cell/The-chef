import React, { useState } from 'react';
import { StyleSheet, View, Alert } from 'react-native';
import { KeyboardAwareContainer } from '../../src/components/common/KeyboardAwareContainer';
import { Colors, Spacing } from '../../src/theme';
import { MealTimeFilter, MealTimeType } from '../../src/components/MealTimeFilter';
import { HostelInfoCard } from '../../src/components/HostelInfoCard';
import { FoodUploadCard } from '../../src/components/FoodUploadCard';
import { AddFoodButton } from '../../src/components/AddFoodButton';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { HostelInfo, FoodItem } from '../../src/types';
import { MealApi } from '../../src/api/meal.api';
import { useChefStore } from '../../src/store/useChefStore';
import { SectionHeaderDivider } from '../../src/components/SectionHeaderDivider';
import { uploadToCloudinary } from '../../src/services/cloudinary.service';

const INITIAL_FOOD_ITEMS: FoodItem[] = [
  { id: '1', itemNumber: 1, name: '', quantity: '', imageUri: undefined },
  { id: '2', itemNumber: 2, name: '', quantity: '', imageUri: undefined },
  { id: '3', itemNumber: 3, name: '', quantity: '', imageUri: undefined },
  { id: '4', itemNumber: 4, name: '', quantity: '', imageUri: undefined },
];

export default function HomeScreen() {
  const { showToast } = useChefStore();
  const [selectedMeal, setSelectedMeal] = useState<MealTimeType>('Morning');
  const [hostelInfo, setHostelInfo] = useState<HostelInfo>({
    hostelNumber: 'Hostel 3 (Block B)',
    capacity: 250,
  });

  const [foodItems, setFoodItems] = useState<FoodItem[]>(INITIAL_FOOD_ITEMS);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleUpdatePress = async () => {
    if (isSubmitting) return;

    // 1. Validate every food card
    const nonCompletelyEmptyItems: { item: FoodItem; cardIndex: number }[] = [];

    foodItems.forEach((item, index) => {
      const hasName = Boolean(item.name && item.name.trim());
      const hasQty = Boolean(item.quantity && item.quantity.toString().trim());
      const hasImage = Boolean(item.imageUri);

      // Ignore completely empty cards
      if (!hasName && !hasQty && !hasImage) {
        return;
      }

      nonCompletelyEmptyItems.push({ item, cardIndex: index + 1 });
    });

    if (nonCompletelyEmptyItems.length === 0) {
      const errorMsg = 'Please fill in at least one food card with an image, food name, and quantity.';
      showToast(errorMsg, 'error');
      Alert.alert('Validation Error', errorMsg);
      return;
    }

    // Verify each non-empty card has all required fields: image, food name, and quantity
    for (const { item, cardIndex } of nonCompletelyEmptyItems) {
      const hasName = Boolean(item.name && item.name.trim());
      const hasQty = Boolean(item.quantity && item.quantity.toString().trim());
      const hasImage = Boolean(item.imageUri);

      if (!hasImage) {
        const errorMsg = `Food item #${cardIndex} is missing an image. Please attach an image.`;
        showToast(errorMsg, 'error');
        Alert.alert('Validation Error', errorMsg);
        return;
      }
      if (!hasName) {
        const errorMsg = `Food item #${cardIndex} is missing a food name. Please enter a name.`;
        showToast(errorMsg, 'error');
        Alert.alert('Validation Error', errorMsg);
        return;
      }
      if (!hasQty) {
        const errorMsg = `Food item #${cardIndex} is missing a quantity. Please enter a quantity.`;
        showToast(errorMsg, 'error');
        Alert.alert('Validation Error', errorMsg);
        return;
      }
    }

    const validFoods = nonCompletelyEmptyItems.map((n) => n.item);

    const getLocalTodayDate = (): string => {
      const d = new Date();
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    // Get current local device date string (YYYY-MM-DD)
    const todayDate = getLocalTodayDate();
    const targetHostel = hostelInfo.hostelNumber || 'Hostel 3 (Block B)';

    try {
      setIsSubmitting(true);

      const mealsWithCloudinaryUrls = await Promise.all(
        validFoods.map(async (f) => {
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
        hostel_id: targetHostel,
        meal_time: selectedMeal,
        meals: mealsWithCloudinaryUrls,
      });

      if (response && (response.success || response)) {
        showToast('Food upload record created successfully!', 'success');
        // Alert.alert('Success', "Today's food details updated successfully!");

        // Reset the entire upload form to default state
        setFoodItems([
          { id: '1', itemNumber: 1, name: '', quantity: '', imageUri: undefined },
          { id: '2', itemNumber: 2, name: '', quantity: '', imageUri: undefined },
          { id: '3', itemNumber: 3, name: '', quantity: '', imageUri: undefined },
          { id: '4', itemNumber: 4, name: '', quantity: '', imageUri: undefined },
        ]);
      }
    } catch (error: any) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Failed to upload food items. Please check network connection and try again.';
      showToast(errorMessage, 'error');
      Alert.alert('Upload Failed', errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAwareContainer
      style={styles.safeArea}
      contentContainerStyle={styles.scrollContent}
    >

      {/* Hostel Selector Dropdown Card */}
      <HostelInfoCard info={hostelInfo} onUpdate={handleHostelUpdate} />

      <SectionHeaderDivider title="Meal Time" />

      {/* Meal Time Filter (Morning, Afternoon, Evening) */}
      <MealTimeFilter
        selectedMeal={selectedMeal}
        onSelectMeal={setSelectedMeal}
      />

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
        disabled={isSubmitting}
      />
    </KeyboardAwareContainer>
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
    // paddingTop: Spacing.xs,
    paddingTop: 0,
    paddingBottom: Spacing.sm,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    rowGap: Spacing.sm,
    marginVertical: Spacing.xs,
  },
  gridColumn: {
    width: '48.5%',
  },
});

