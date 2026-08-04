import React, { useState } from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Radius, Shadows } from '../theme';

export type MealTimeType = 'Morning' | 'Afternoon' | 'Evening';

interface MealTab {
  id: MealTimeType;
  title: string;
  subtitle: string;
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
}

interface MealTimeFilterProps {
  selectedMeal?: MealTimeType;
  onSelectMeal?: (meal: MealTimeType) => void;
  showSectionHeader?: boolean;
  sectionTitle?: string;
}

const MEAL_TABS: MealTab[] = [
  {
    id: 'Morning',
    title: 'Morning',
    subtitle: 'Breakfast',
    iconName: 'weather-sunset',
  },
  {
    id: 'Afternoon',
    title: 'Afternoon',
    subtitle: 'Lunch',
    iconName: 'white-balance-sunny',
  },
  {
    id: 'Evening',
    title: 'Evening',
    subtitle: 'Dinner',
    iconName: 'weather-night',
  },
];

export const MealTimeFilter: React.FC<MealTimeFilterProps> = ({
  selectedMeal = 'Morning',
  onSelectMeal,
  showSectionHeader = true,
  sectionTitle = 'MEAL TIME',
}) => {
  const [activeMeal, setActiveMeal] = useState<MealTimeType>(selectedMeal);

  const handlePress = (meal: MealTimeType) => {
    setActiveMeal(meal);
    if (onSelectMeal) {
      onSelectMeal(meal);
    }
  };

  return (
    <View style={styles.wrapper}>

      <View style={styles.container}>
        {MEAL_TABS.map((tab) => {
          const isSelected = activeMeal === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => handlePress(tab.id)}
              style={[
                styles.tabCard,
                isSelected ? styles.selectedCard : styles.unselectedCard,
              ]}
            >
              <MaterialCommunityIcons
                name={tab.iconName}
                size={22}
                color={isSelected ? Colors.primary : Colors.textPrimary}
                style={styles.icon}
              />

              <View style={styles.textColumn}>
                <Text
                  style={[
                    styles.titleText,
                    isSelected ? styles.selectedTitle : styles.unselectedTitle,
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.75}
                >
                  {tab.title}
                </Text>
                <Text
                  style={[
                    styles.subtitleText,
                    isSelected ? styles.selectedSubtitle : styles.unselectedSubtitle,
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.75}
                >
                  {tab.subtitle}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: Spacing.xs,
  },
  headerDividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Spacing.md,
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm + 2,
  },
  lineGradient: {
    flex: 1,
    height: 1.5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: 1.2,
    marginHorizontal: Spacing.md,
    textTransform: 'uppercase',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  tabCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
    borderWidth: 1,
    gap: 5,
  },
  selectedCard: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
    borderWidth: 1.5,
    ...Shadows.none,
  },
  unselectedCard: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  icon: {
    marginRight: 0,
  },
  textColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 12,
    fontWeight: '700',
  },
  selectedTitle: {
    color: Colors.primary,
  },
  unselectedTitle: {
    color: Colors.textPrimary,
  },
  subtitleText: {
    fontSize: 10,
    fontWeight: '400',
    marginTop: 1,
  },
  selectedSubtitle: {
    color: Colors.textSecondary,
  },
  unselectedSubtitle: {
    color: Colors.textSecondary,
  },
});
