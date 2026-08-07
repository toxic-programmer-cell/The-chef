import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  Image,
  useWindowDimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Shadows, Typography, ComponentStyles } from '../theme';

export interface MenuItemDish {
  id: string;
  name: string;
  quantity: string;
  unit?: string;
  imageUri: string;
}

export interface MealMenuCategory {
  id: string;
  title: string;
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
  dateString: string;
  dishes: MenuItemDish[];
}

const DEFAULT_MEAL_MENUS: MealMenuCategory[] = [
  {
    id: 'morning-menu',
    title: 'Morning Menu',
    iconName: 'weather-sunset',
    dateString: 'Tue, 20 May 2025',
    dishes: [
      {
        id: 'm-1',
        name: 'Idli',
        quantity: '20 kg',
        imageUri:
          'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'm-2',
        name: 'Upma',
        quantity: '15 kg',
        imageUri:
          'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'm-3',
        name: 'Banana',
        quantity: '30 pcs',
        imageUri:
          'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'afternoon-menu',
    title: 'Afternoon Menu',
    iconName: 'white-balance-sunny',
    dateString: 'Tue, 20 May 2025',
    dishes: [
      {
        id: 'a-1',
        name: 'Paneer Butter Masala',
        quantity: '40 kg',
        imageUri:
          'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'a-2',
        name: 'Jeera Rice',
        quantity: '60 kg',
        imageUri:
          'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'evening-menu',
    title: 'Evening Menu',
    iconName: 'weather-night',
    dateString: 'Tue, 20 May 2025',
    dishes: [
      {
        id: 'e-1',
        name: 'Dal Tadka',
        quantity: '35 kg',
        imageUri:
          'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'e-2',
        name: 'Roti',
        quantity: '300 pcs',
        imageUri:
          'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
];

interface MenuAccordionListProps {
  menus?: MealMenuCategory[];
  selectedMeal?: 'Morning' | 'Afternoon' | 'Evening';
}

export const MenuAccordionList: React.FC<MenuAccordionListProps> = ({
  menus = DEFAULT_MEAL_MENUS,
  selectedMeal,
}) => {
  const { width } = useWindowDimensions();
  const isSmallDevice = width < 385;
  const isExtraSmall = width < 350;

  // Track expanded state for menu categories (default expanded)
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'morning-menu': true,
    'afternoon-menu': true,
    'evening-menu': true,
  });

  const toggleAccordion = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getFormattedDate = (fullDate: string) => {
    if (isExtraSmall) {
      return fullDate.replace(/^[A-Za-z]+,\s*/, '').replace(/\s*\d{4}$/, '');
    }
    if (isSmallDevice) {
      return fullDate.replace(/^[A-Za-z]+,\s*/, '');
    }
    return fullDate;
  };

  const visibleMenus = menus.filter((menu) => {
    if (!selectedMeal) return true;
    if (selectedMeal === 'Morning') return menu.id === 'morning-menu' || menu.title.toLowerCase().includes('morning');
    if (selectedMeal === 'Afternoon') return menu.id === 'afternoon-menu' || menu.title.toLowerCase().includes('afternoon');
    if (selectedMeal === 'Evening') return menu.id === 'evening-menu' || menu.title.toLowerCase().includes('evening');
    return true;
  });

  return (
    <View style={styles.container}>
      {visibleMenus.map((menu) => {
        const isExpanded = !!expandedIds[menu.id];
        return (
          <View key={menu.id} style={styles.accordionCard}>
            {/* Accordion Header */}
            <Pressable
              onPress={() => toggleAccordion(menu.id)}
              style={({ pressed }) => [
                styles.headerBar,
                isSmallDevice && styles.headerBarSmall,
                isExpanded && styles.headerBarExpanded,
                pressed && styles.pressed,
              ]}
            >
              {/* Left: Icon + Title */}
              <View style={[styles.headerLeft, isSmallDevice && styles.headerLeftSmall]}>
                <MaterialCommunityIcons
                  name={menu.iconName}
                  size={isSmallDevice ? 18 : 22}
                  color={isExpanded ? Colors.primary : Colors.textPrimary}
                />
                <Text
                  style={[
                    styles.menuTitle,
                    isSmallDevice && styles.menuTitleSmall,
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.75}
                >
                  {menu.title}
                </Text>
              </View>

              {/* Right: Orange Calendar Icon + Date + Chevron */}
              <View style={[styles.headerRight, isSmallDevice && styles.headerRightSmall]}>
                <MaterialCommunityIcons
                  name="calendar-month-outline"
                  size={isSmallDevice ? 14 : 17}
                  color={Colors.primary}
                />
                <Text
                  style={[
                    styles.dateText,
                    isSmallDevice && styles.dateTextSmall,
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.75}
                >
                  {getFormattedDate(menu.dateString)}
                </Text>
                <MaterialCommunityIcons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={isSmallDevice ? 16 : 18}
                  color={Colors.textPrimary}
                />
              </View>
            </Pressable>

            {/* Accordion Expanded Content */}
            {isExpanded && (
              <View
                style={[
                  styles.expandedContent,
                  isSmallDevice && styles.expandedContentSmall,
                ]}
              >
                {menu.dishes.map((dish, index) => (
                  <React.Fragment key={dish.id}>
                    <View style={styles.dishRow}>
                      {/* Dish Image */}
                      <Image
                        source={{ uri: dish.imageUri }}
                        style={[
                          styles.dishImage,
                          isSmallDevice && styles.dishImageSmall,
                        ]}
                      />

                      {/* Dish Name */}
                      <Text
                        style={[
                          styles.dishName,
                          isSmallDevice && styles.dishNameSmall,
                        ]}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.75}
                      >
                        {dish.name}
                      </Text>

                      {/* Fixed Position Vertical Separator */}
                      <View
                        style={[
                          ComponentStyles.dividerVertical,
                          styles.verticalDivider,
                          isSmallDevice && styles.verticalDividerSmall,
                        ]}
                      />

                      {/* Fixed Width Quantity Container */}
                      <View style={[styles.quantityContainer, isSmallDevice && styles.quantityContainerSmall]}>
                        <Text
                          style={[
                            styles.quantityText,
                            isSmallDevice && styles.quantityTextSmall,
                          ]}
                          numberOfLines={1}
                          adjustsFontSizeToFit
                          minimumFontScale={0.75}
                        >
                          {(() => {
                            const qtyStr = String(dish.quantity || '').trim();
                            if (/[a-zA-Z]/.test(qtyStr)) return qtyStr;
                            const u = dish.unit?.toLowerCase();
                            const unitLabel = u === 'pieces' ? 'Pieces' : u === 'liters' || u === 'liter' ? 'Liters' : 'kg';
                            return `${qtyStr} ${unitLabel}`;
                          })()}
                        </Text>
                      </View>
                    </View>

                    {index < menu.dishes.length - 1 && (
                      <View style={ComponentStyles.dividerHorizontal} />
                    )}
                  </React.Fragment>
                ))}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  accordionCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Shadows.card,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg - 2,
  },
  headerBarSmall: {
    paddingHorizontal: Spacing.md - 2,
    paddingVertical: Spacing.md,
  },
  headerBarExpanded: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexShrink: 1,
    marginRight: Spacing.sm,
  },
  headerLeftSmall: {
    gap: Spacing.xs + 1,
    marginRight: Spacing.xs + 2,
  },
  menuTitle: {
    ...Typography.sectionTitle,
    flexShrink: 1,
  },
  menuTitleSmall: {
    fontSize: 13,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexShrink: 0,
  },
  headerRightSmall: {
    gap: Spacing.xs,
  },
  dateText: {
    ...Typography.dateText,
    fontSize: 12.5,
  },
  dateTextSmall: {
    fontSize: 11,
  },
  expandedContent: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderTopWidth: 0,
  },
  expandedContentSmall: {
    paddingHorizontal: Spacing.md - 2,
  },
  dishRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md - 2,
  },
  dishImage: {
    width: 52,
    height: 52,
    borderRadius: Radius.md,
    backgroundColor: '#F1F5F9',
  },
  dishImageSmall: {
    width: 44,
    height: 44,
    borderRadius: Radius.sm,
  },
  dishName: {
    flex: 1,
    ...Typography.sectionTitle,
    marginLeft: Spacing.md,
    marginRight: Spacing.xs,
  },
  dishNameSmall: {
    fontSize: 13.5,
    marginLeft: Spacing.sm,
    marginRight: Spacing.xxs,
  },
  verticalDivider: {
    marginRight: Spacing.md,
  },
  verticalDividerSmall: {
    height: 26,
    marginRight: Spacing.sm,
  },
  quantityContainer: {
    width: 75,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  quantityContainerSmall: {
    width: 65,
  },
  quantityText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
    textAlign: 'right',
  },
  quantityTextSmall: {
    fontSize: 12.5,
  },
  pressed: {
    opacity: 0.8,
  },
});
