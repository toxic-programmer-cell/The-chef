import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { TopBar } from '../../src/components/TopBar';
import { useChefStore } from '../../src/store/useChefStore';
import { Colors, Radii, Spacing } from '../../src/theme/colors';

export default function HistoryScreen() {
  const { chefStatus, toggleChefStatus, unreadNotifications, uploadHistory } = useChefStore();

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
          <Text style={styles.title}>Upload History</Text>
          <Text style={styles.subtitle}>Previous meal submissions and hostel distribution logs</Text>
        </View>

        {uploadHistory.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="clock" size={40} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No history logs found.</Text>
          </View>
        ) : (
          uploadHistory.map((item) => (
            <View key={item.id} style={styles.historyCard}>
              <View style={styles.cardHeader}>
                <View style={styles.dateRow}>
                  <Ionicons name="calendar-outline" size={16} color={Colors.primary} />
                  <Text style={styles.dateText}>{item.date}</Text>
                </View>
                <View style={styles.statusBadge}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Hostel:</Text>
                <Text style={styles.infoValue}>
                  {item.hostelInfo.hostelNumber} ({item.hostelInfo.totalStudents} Students)
                </Text>
              </View>

              <Text style={styles.foodSectionTitle}>Items Uploaded:</Text>
              {item.foodItems.map((food, i) => (
                <View key={food.id || i} style={styles.foodItemRow}>
                  <Text style={styles.foodBullet}>•</Text>
                  <Text style={styles.foodName}>{food.name || 'Unnamed Food Item'}</Text>
                  <Text style={styles.foodQty}>{food.quantity}</Text>
                </View>
              ))}
            </View>
          ))
        )}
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
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyText: {
    marginTop: Spacing.sm,
    color: Colors.textMuted,
    fontSize: 14,
  },
  historyCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Radii.card,
    padding: Spacing.md + 2,
    marginBottom: Spacing.md,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.successLight,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: Radii.full,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.successText,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: Spacing.sm + 2,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
    gap: Spacing.xs,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  foodSectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  foodItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  foodBullet: {
    color: Colors.primary,
    fontWeight: 'bold',
    marginRight: 6,
  },
  foodName: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  foodQty: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});
