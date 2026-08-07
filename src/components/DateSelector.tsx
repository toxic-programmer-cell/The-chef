import React, { useState } from 'react';
import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Shadows, Typography } from '../theme';

export interface DateItem {
  day: string;
  date: number;
  month: number;
  year: number;
  fullDateString: string;
}

interface DateSelectorProps {
  initialDate?: Date;
  selectedDate?: string;
  onDateSelect?: (date: DateItem) => void;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const DateSelector: React.FC<DateSelectorProps> = ({ initialDate, selectedDate, onDateSelect }) => {
  // Current active date (defaults to device today's local date for calendar view)
  const [currentDate, setCurrentDate] = useState<Date>(initialDate || new Date());

  const createDateItem = (d: Date): DateItem => {
    const dayName = SHORT_DAYS[d.getDay()];
    const monthName = MONTH_NAMES[d.getMonth()].slice(0, 3);
    return {
      day: dayName,
      date: d.getDate(),
      month: d.getMonth(),
      year: d.getFullYear(),
      fullDateString: `${dayName}, ${d.getDate()} ${monthName} ${d.getFullYear()}`,
    };
  };

  // Compute all days of the selected month
  const getMonthDays = (refDate: Date): DateItem[] => {
    const year = refDate.getFullYear();
    const month = refDate.getMonth();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const result: DateItem[] = [];
    for (let i = 1; i <= totalDays; i++) {
      const d = new Date(year, month, i);
      result.push(createDateItem(d));
    }
    return result;
  };

  const days = getMonthDays(currentDate);

  const handlePrevMonth = () => {
    const newDate = new Date(currentDate);
    const dayNum = currentDate.getDate();
    newDate.setMonth(currentDate.getMonth() - 1);

    const maxDays = new Date(newDate.getFullYear(), newDate.getMonth() + 1, 0).getDate();
    newDate.setDate(Math.min(dayNum, maxDays));

    setCurrentDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(currentDate);
    const dayNum = currentDate.getDate();
    newDate.setMonth(currentDate.getMonth() + 1);

    const maxDays = new Date(newDate.getFullYear(), newDate.getMonth() + 1, 0).getDate();
    newDate.setDate(Math.min(dayNum, maxDays));

    setCurrentDate(newDate);
  };

  const handleSelectDate = (item: DateItem) => {
    const newD = new Date(item.year, item.month, item.date);
    setCurrentDate(newD);
    if (onDateSelect) {
      onDateSelect(item);
    }
  };

  const formattedMonth = `${MONTH_NAMES[currentDate.getMonth()].slice(0, 3)} ${currentDate.getFullYear()}`;

  return (
    <View style={styles.cardContainer}>
      {/* Top Header Row */}
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <MaterialCommunityIcons
            name="calendar-month-outline"
            size={20}
            color={Colors.primary}
          />
          <Text
            style={styles.sectionTitle}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            Select Date
          </Text>
        </View>

        {/* Dynamic Month Switcher */}
        <View style={styles.monthSwitcher}>
          <Pressable
            onPress={handlePrevMonth}
            hitSlop={8}
            style={({ pressed }) => [styles.arrowBtn, pressed && styles.pressed]}
          >
            <MaterialCommunityIcons
              name="chevron-left"
              size={20}
              color={Colors.primary}
            />
          </Pressable>

          <Text
            style={styles.monthText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {formattedMonth}
          </Text>

          <Pressable
            onPress={handleNextMonth}
            hitSlop={8}
            style={({ pressed }) => [styles.arrowBtn, pressed && styles.pressed]}
          >
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color={Colors.primary}
            />
          </Pressable>
        </View>
      </View>

      {/* Dynamic Swipable Date Strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled={true}
        contentContainerStyle={styles.dateStripContent}
      >
        {days.map((item) => {
          const itemDateStr = `${item.year}-${String(item.month + 1).padStart(2, '0')}-${String(item.date).padStart(2, '0')}`;
          const isSelected = selectedDate ? selectedDate === itemDateStr : false;

          const now = new Date();
          const isToday =
            now.getDate() === item.date &&
            now.getMonth() === item.month &&
            now.getFullYear() === item.year;

          return (
            <Pressable
              key={`${item.year}-${item.month}-${item.date}`}
              onPress={() => handleSelectDate(item)}
              style={[
                styles.dateButton,
                isToday && !isSelected && styles.todayDateButton,
                isSelected && styles.selectedDateButton,
              ]}
            >
              <Text
                style={[
                  styles.dayLabel,
                  isSelected
                    ? styles.selectedDayLabel
                    : isToday
                      ? styles.todayDayLabel
                      : styles.unselectedDayLabel,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.75}
              >
                {item.day}
              </Text>
              <Text
                style={[
                  styles.dateNumber,
                  isSelected
                    ? styles.selectedDateNumber
                    : isToday
                      ? styles.todayDateNumber
                      : styles.unselectedDateNumber,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.75}
              >
                {item.date}
              </Text>

              {isSelected ? (
                <View style={styles.selectedDot} />
              ) : isToday ? (
                <View style={styles.todayDot} />
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.xs,
    marginBottom: Spacing.xs + 2,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.none,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.sectionTitle,
  },
  monthSwitcher: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
  },
  arrowBtn: {
    padding: 2,
  },
  monthText: {
    ...Typography.sectionTitle,
    fontSize: 13,
  },
  dateStripContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: 2,
  },
  dateButton: {
    width: 46,
    height: 58,
    borderRadius: Radius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.transparent,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.xxs,
  },
  todayDateButton: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: '#FFF7F2',
  },
  selectedDateButton: {
    backgroundColor: Colors.primary,
    ...Shadows.button,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: Spacing.xxs,
  },
  unselectedDayLabel: {
    color: Colors.textSecondary,
  },
  todayDayLabel: {
    color: Colors.primary,
    fontWeight: '700',
  },
  selectedDayLabel: {
    color: 'rgba(255, 255, 255, 0.92)',
  },
  dateNumber: {
    fontSize: 15,
    fontWeight: '700',
  },
  unselectedDateNumber: {
    color: Colors.textPrimary,
  },
  todayDateNumber: {
    color: Colors.primary,
    fontWeight: '800',
  },
  selectedDateNumber: {
    color: Colors.white,
    fontWeight: '800',
    fontSize: 16.5,
  },
  todayDot: {
    width: 4,
    height: 4,
    borderRadius: Radius.xs / 2,
    backgroundColor: Colors.primary,
    marginTop: 3,
  },
  selectedDot: {
    width: 4,
    height: 4,
    borderRadius: Radius.xs / 2,
    backgroundColor: Colors.white,
    marginTop: 3,
  },
  pressed: {
    opacity: 0.7,
  },
});
