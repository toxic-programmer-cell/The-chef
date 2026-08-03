import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { Feather, MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useChefStore } from '../../src/store/useChefStore';
import { Colors, Radii, Spacing } from '../../src/theme/colors';

export default function ProfileScreen() {
  const router = useRouter();
  const { chefStatus, toggleChefStatus, showToast } = useChefStore();

  const profileMenu = [
    { title: 'Personal Information', icon: 'person-outline', action: 'info' },
    { title: 'Hostel Assignment', icon: 'business-outline', action: 'hostel' },
    { title: 'Notification Settings', icon: 'notifications-outline', action: 'notif' },
    { title: 'Help & Support', icon: 'help-circle-outline', action: 'help' },
  ];

  return (
    <View style={styles.flexContainer}>
      {/* Top Header Bar with Back Action */}
      <View style={styles.topHeader}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && styles.pressed]}
        >
          <Feather name="arrow-left" size={20} color={Colors.textPrimary} />
        </Pressable>
        <Text style={styles.topHeaderTitle}>Chef Profile</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card Header */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarTextLarge}>M</Text>
          </View>

          <Text style={styles.chefName}>Chef Marco Rossi</Text>
          <Text style={styles.chefTitle}>Head Chef • Central Kitchen Unit 1</Text>

          <View style={styles.statusBadgeWrapper}>
            <StatusBadge status={chefStatus} onToggle={toggleChefStatus} />
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {profileMenu.map((item, idx) => (
            <Pressable
              key={idx}
              onPress={() => showToast(`${item.title} opened.`, 'success')}
              style={({ pressed }) => [styles.menuItem, pressed && styles.pressed]}
            >
              <View style={styles.menuLeft}>
                <Ionicons name={item.icon as any} size={20} color={Colors.textPrimary} />
                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>
              <Feather name="chevron-right" size={18} color={Colors.textSecondary} />
            </Pressable>
          ))}
        </View>

        {/* Logout Button */}
        <Pressable
          onPress={() => showToast('Logout simulated.', 'error')}
          style={({ pressed }) => [styles.logoutBtn, pressed && styles.pressed]}
        >
          <MaterialIcons name="logout" size={20} color={Colors.danger} />
          <Text style={styles.logoutBtnText}>Logout</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    backgroundColor: Colors.background,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    backgroundColor: Colors.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  topHeaderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  profileHeaderCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Radii.card,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  avatarLarge: {
    width: 72,
    height: 72,
    borderRadius: Radii.full,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm + 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 2,
  },
  avatarTextLarge: {
    color: Colors.textWhite,
    fontSize: 28,
    fontWeight: '700',
  },
  chefName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  chefTitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusBadgeWrapper: {
    marginTop: Spacing.md,
  },
  menuContainer: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Radii.card,
    paddingVertical: Spacing.xs,
    marginBottom: Spacing.lg,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md - 2,
    borderBottomWidth: 1,
    borderColor: Colors.borderLight,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 4,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.dangerLight,
    paddingVertical: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  logoutBtnText: {
    color: Colors.danger,
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
