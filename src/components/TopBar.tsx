import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Radii, Spacing } from '../theme/colors';
import { StatusBadge } from './StatusBadge';
import { ChefStatus } from '../types';

interface TopBarProps {
  chefName?: string;
  status: ChefStatus;
  unreadCount?: number;
  onToggleStatus: () => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  chefName = 'Chef Marco',
  status,
  unreadCount = 0,
  onToggleStatus,
  onNotificationPress,
  onProfilePress,
}) => {
  const router = useRouter();
  const handleProfilePress = onProfilePress || (() => router.push('/profile'));
  return (
    <View style={styles.headerContainer}>
      {/* Left: Logo & App Title */}
      <View style={styles.leftSection}>
        <View style={styles.logoContainer}>
          <MaterialCommunityIcons name="chef-hat" size={24} color={Colors.primary} />
        </View>
        <View style={styles.titleTextContainer}>
          <Text style={styles.dashboardTitle}>Chef Dashboard</Text>
          <Text style={styles.greetingSubtitle}>{chefName}</Text>
        </View>
      </View>

      {/* Right: Notification, Status Badge & Profile */}
      <View style={styles.rightSection}>
        <StatusBadge status={status} onToggle={onToggleStatus} />

        <Pressable
          onPress={onNotificationPress}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          accessibilityLabel="Notifications"
        >
          <Ionicons name="notifications-outline" size={20} color={Colors.textPrimary} />
          {unreadCount > 0 && (
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>
                {unreadCount > 9 ? '9+' : unreadCount}
              </Text>
            </View>
          )}
        </Pressable>

        <Pressable
          onPress={handleProfilePress}
          style={({ pressed }) => [styles.avatarContainer, pressed && styles.pressed]}
          accessibilityLabel="Profile"
        >
          <Text style={styles.avatarText}>M</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  logoContainer: {
    width: 44,
    height: 44,
    borderRadius: Radii.lg,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  titleTextContainer: {
    justifyContent: 'center',
  },
  dashboardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  greetingSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textSecondary,
    marginTop: 1,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    backgroundColor: Colors.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: Colors.primary,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: Colors.cardBackground,
  },
  badgeText: {
    color: Colors.textWhite,
    fontSize: 9,
    fontWeight: '700',
  },
  avatarContainer: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    backgroundColor: Colors.textPrimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.textWhite,
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
