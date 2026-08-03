import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useChefStore } from '../../src/store/useChefStore';
import { TopBar } from '../../src/components/TopBar';
import { FoodUploadCard } from '../../src/components/FoodUploadCard';
import { AddFoodButton } from '../../src/components/AddFoodButton';
import { HostelInfoCard } from '../../src/components/HostelInfoCard';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { EmptyState } from '../../src/components/EmptyState';
import { Colors, Radii, Spacing } from '../../src/theme/colors';
import { db } from "../../src/firebase/firebase";

export default function ChefDashboardScreen() {
  const {
    chefStatus,
    toggleChefStatus,
    unreadNotifications,
    clearNotifications,
    foodItems,
    addFoodItem,
    removeFoodItem,
    updateFoodItem,
    hostelInfo,
    updateHostelInfo,
    isUploading,
    submitDailyFood,
    showToast,
  } = useChefStore();

  // console.log("Firestore:", db);

  return (
    <KeyboardAvoidingView
      style={styles.flexContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Top Bar Header */}
      <TopBar
        chefName="Chef Marco"
        status={chefStatus}
        unreadCount={unreadNotifications}
        onToggleStatus={toggleChefStatus}
        onNotificationPress={() => {
          clearNotifications();
          showToast('Notifications cleared.', 'success');
        }}
      />

      {/* Main Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Daily Food Section Title */}
        <View style={styles.sectionHeader}>
          <View style={styles.titleRow}>
            <Text
              style={styles.sectionTitle}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.85}
            >
              Daily Food Upload
            </Text>
            <View style={styles.countBadge}>
              <Text
                style={styles.countBadgeText}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {foodItems.length} Items
              </Text>
            </View>
          </View>
          <Text
            style={styles.sectionDescription}
            numberOfLines={2}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Upload food images and portion quantities for today's meals.
          </Text>
        </View>

        {/* Food Cards List or Empty State */}
        {foodItems.length === 0 ? (
          <EmptyState onAddPress={addFoodItem} />
        ) : (
          <View style={styles.gridContainer}>
            {foodItems.map((item) => (
              <View key={item.id} style={styles.gridItem}>
                <FoodUploadCard
                  item={item}
                  canDelete={foodItems.length > 1}
                  onUpdate={(updates) => updateFoodItem(item.id, updates)}
                  onDelete={() => removeFoodItem(item.id)}
                />
              </View>
            ))}
          </View>
        )}

        {/* Floating / Prominent Add Food Button */}
        {foodItems.length > 0 && <AddFoodButton onPress={addFoodItem} />}

        {/* Hostel Information Section */}
        <View style={styles.sectionHeader}>
          <Text
            style={styles.sectionTitle}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Hostel Distribution
          </Text>
          <Text
            style={styles.sectionDescription}
            numberOfLines={2}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Specify target hostel unit and expected total students.
          </Text>
        </View>

        <HostelInfoCard info={hostelInfo} onUpdate={updateHostelInfo} />

        {/* Primary Action Button */}
        <PrimaryButton
          title="Upload Today's Food"
          iconName="upload-cloud"
          isLoading={isUploading}
          onPress={submitDailyFood}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xxl,
  },
  sectionHeader: {
    marginBottom: Spacing.sm + 4,
    marginTop: Spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  sectionDescription: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  countBadge: {
    backgroundColor: Colors.surfaceSubtle,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  countBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  gridItem: {
    width: '48.5%',
  },
});
