import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Pressable,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { TopBar } from '../../src/components/TopBar';
import { useChefStore } from '../../src/store/useChefStore';
import { Colors, Radii, Spacing } from '../../src/theme/colors';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function MenuScreen() {
  const { chefStatus, toggleChefStatus, unreadNotifications, showToast } = useChefStore();
  const [selectedDay, setSelectedDay] = useState('Mon');

  const menuSchedule = [
    {
      meal: 'Breakfast',
      time: '7:30 AM - 9:00 AM',
      items: 'Idli Sambar, Medu Vada, Tea & Coffee',
      icon: 'weather-sunset-up',
    },
    {
      meal: 'Lunch',
      time: '12:30 PM - 2:00 PM',
      items: 'Paneer Butter Masala, Dal Tadka, Jeera Rice, Chapati, Salad',
      icon: 'weather-sunny',
    },
    {
      meal: 'Snacks',
      time: '5:00 PM - 6:00 PM',
      items: 'Samosa, Green Chutney, Masala Chai',
      icon: 'coffee',
    },
    {
      meal: 'Dinner',
      time: '7:30 PM - 9:00 PM',
      items: 'Mix Veg Curry, Yellow Dal, Steam Rice, Phulka Roti',
      icon: 'weather-night',
    },
  ];

  return (
    <View style={styles.flexContainer}>
      <TopBar
        chefName="Chef Marco"
        status={chefStatus}
        unreadCount={unreadNotifications}
        onToggleStatus={toggleChefStatus}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Weekly Menu Schedule</Text>
          <Text style={styles.subtitle}>Review and manage daily hostel meal plans</Text>
        </View>

        {/* Days selector bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daysRow}
        >
          {DAYS.map((day) => {
            const isSelected = selectedDay === day;
            return (
              <Pressable
                key={day}
                onPress={() => setSelectedDay(day)}
                style={[styles.dayPill, isSelected && styles.selectedDayPill]}
              >
                <Text style={[styles.dayText, isSelected && styles.selectedDayText]}>
                  {day}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Meal cards list */}
        <View style={styles.cardsContainer}>
          {menuSchedule.map((schedule, idx) => (
            <View key={idx} style={styles.card}>
              <View style={styles.cardTop}>
                <View style={styles.mealBadge}>
                  <MaterialCommunityIcons
                    name={schedule.icon as any}
                    size={18}
                    color={Colors.primary}
                  />
                  <Text style={styles.mealTitle}>{schedule.meal}</Text>
                </View>
                <Text style={styles.timeText}>{schedule.time}</Text>
              </View>

              <Text style={styles.itemsText}>{schedule.items}</Text>

              <View style={styles.cardFooter}>
                <Pressable
                  onPress={() => showToast(`Edit ${schedule.meal} requested.`, 'success')}
                  style={styles.editBtn}
                >
                  <Feather name="edit-2" size={14} color={Colors.primary} />
                  <Text style={styles.editBtnText}>Edit Menu</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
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
  header: {
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  daysRow: {
    gap: Spacing.xs + 4,
    paddingBottom: Spacing.md,
  },
  dayPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.full,
    backgroundColor: Colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectedDayPill: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  selectedDayText: {
    color: Colors.textWhite,
    fontWeight: '700',
  },
  cardsContainer: {
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Radii.card,
    padding: Spacing.md + 2,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  mealBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
  },
  mealTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  itemsText: {
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderColor: Colors.borderLight,
    paddingTop: Spacing.sm,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radii.md,
  },
  editBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
});
