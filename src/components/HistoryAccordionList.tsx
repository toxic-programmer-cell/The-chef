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
import { Colors, Spacing, Radius, Typography, ComponentStyles } from '../theme';

export interface HistoryDishItem {
  id: string;
  name: string;
  quantity: string;
  unit?: string;
  imageUri: string;
  hostel_id?: string;
}

export interface HistoryGroup {
  id: string;
  dateString: string;
  dishes: HistoryDishItem[];
}

interface HistoryAccordionListProps {
  groups?: HistoryGroup[];
}

const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80';
const DishImageItem: React.FC<{ imageUri: string; isSmallDevice: boolean }> = ({ imageUri, isSmallDevice }) => {
  const [currentUri, setCurrentUri] = useState<string>(imageUri || DEFAULT_FALLBACK_IMAGE);
  return (
    <Image
      source={{ uri: currentUri }}
      // onError={() => setCurrentUri(DEFAULT_FALLBACK_IMAGE)}
      style={[
        styles.dishImage,
        isSmallDevice && styles.dishImageSmall,
      ]}
    />
  );
};

export const HistoryAccordionList: React.FC<HistoryAccordionListProps> = ({
  groups = [],
}) => {
  const { width } = useWindowDimensions();
  const isSmallDevice = width < 385;

  // console.log(groups)

  // Track manually toggled accordion states
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleAccordion = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <View style={styles.container}>
      {/* Section Title Header */}
      <View style={styles.sectionHeader}>
        <View style={styles.headerTitleGroup}>
          <MaterialCommunityIcons
            name="history"
            size={22}
            color={Colors.primary}
          />
          <Text
            style={styles.sectionTitle}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            History
          </Text>
        </View>

        <Text
          style={styles.subtitleText}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
        >
          Your uploaded items
        </Text>
      </View>

      {/* Accordions List */}
      <View style={styles.accordionGroup}>
        {groups.map((group, index) => {
          const isExpanded =
            expandedIds[group.id] !== undefined ? expandedIds[group.id] : index === 0;
          return (
            <View key={group.id} style={styles.accordionCard}>
              {/* Accordion Header */}
              <Pressable
                onPress={() => toggleAccordion(group.id)}
                style={({ pressed }) => [
                  styles.accordionHeader,
                  isSmallDevice && styles.accordionHeaderSmall,
                  isExpanded && styles.accordionHeaderExpanded,
                  pressed && styles.pressed,
                ]}
              >
                <View style={[styles.headerLeft, isSmallDevice && styles.headerLeftSmall]}>
                  <MaterialCommunityIcons
                    name="calendar-month-outline"
                    size={isSmallDevice ? 18 : 20}
                    color={Colors.primary}
                  />
                  <Text
                    style={[
                      styles.dateTitle,
                      isSmallDevice && styles.dateTitleSmall,
                    ]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}
                  >
                    {group.dateString}
                  </Text>
                </View>

                <MaterialCommunityIcons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={isSmallDevice ? 18 : 20}
                  color={Colors.textPrimary}
                />
              </Pressable>

              {/* Accordion Expanded Content */}
              {isExpanded && (
                <View
                  style={[
                    styles.expandedContent,
                    isSmallDevice && styles.expandedContentSmall,
                  ]}
                >
                  {group.dishes.map((dish, index) => (
                    <React.Fragment key={dish.id}>
                      <View style={styles.dishRow}>
                        {/* Thumbnail Image */}
                        {/* <Image
                          source={{ uri: dish.imageUri }}
                          style={[
                            styles.dishImage,
                            isSmallDevice && styles.dishImageSmall,
                          ]}
                        /> */}
                        <DishImageItem imageUri={dish.imageUri} isSmallDevice={isSmallDevice} />

                        {/* Dish Name & Hostel Info */}
                        <View style={[styles.dishTextContainer, isSmallDevice && styles.dishTextContainerSmall]}>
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
                          {Boolean(dish.hostel_id) && (
                            <Text
                              style={[
                                styles.hostelSubtext,
                                isSmallDevice && styles.hostelSubtextSmall,
                              ]}
                              numberOfLines={1}
                            >
                              {dish.hostel_id}
                            </Text>
                          )}
                        </View>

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

                      {index < group.dishes.length - 1 && (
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  headerTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  subtitleText: {
    ...Typography.bodySecondary,
  },
  accordionGroup: {
    gap: Spacing.md - 2,
  },
  accordionCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: '#FCEBE1',
    overflow: 'hidden',
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg - 2,
  },
  accordionHeaderSmall: {
    paddingHorizontal: Spacing.md - 2,
    paddingVertical: Spacing.md,
  },
  accordionHeaderExpanded: {
    borderBottomWidth: 1,
    borderBottomColor: '#FCEBE1',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    flexShrink: 1,
    marginRight: Spacing.sm,
  },
  headerLeftSmall: {
    gap: Spacing.xs + 2,
    marginRight: Spacing.xs + 2,
  },
  dateTitle: {
    ...Typography.sectionTitle,
    flexShrink: 1,
  },
  dateTitleSmall: {
    fontSize: 13.5,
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
  dishTextContainer: {
    flex: 1,
    marginLeft: Spacing.md,
    marginRight: Spacing.xs,
    justifyContent: 'center',
  },
  dishTextContainerSmall: {
    marginLeft: Spacing.sm,
    marginRight: Spacing.xxs,
  },
  dishName: {
    ...Typography.sectionTitle,
  },
  dishNameSmall: {
    fontSize: 13.5,
  },
  hostelSubtext: {
    fontSize: 10.5,
    color: Colors.textSecondary,
    marginTop: 2,
    fontWeight: '400',
  },
  hostelSubtextSmall: {
    fontSize: 10.5,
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
    fontSize: 13,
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
