import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Modal,
  Pressable,
  Image,
  Switch,
  ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Typography, ComponentStyles } from '../theme';
import { ChefStatus } from '../types';
import { useAuth } from '../auth/useAuth';

interface ProfileModalProps {
  visible: boolean;
  onClose: () => void;
  chefName?: string;
  role?: string;
  hostelAssigned?: string;
  status: ChefStatus;
  onToggleStatus: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  visible,
  onClose,
  chefName,
  role,
  hostelAssigned = 'Hostel 3 (Block B)',
  status,
  onToggleStatus,
}) => {
  const { logout, currentUser } = useAuth();
  const isOnDuty = status === 'On Duty';

  const activeChefName = chefName || currentUser?.name || 'Chef Marco Rossi';
  const activeRole =
    role ||
    (currentUser?.role ? `${currentUser.role.toUpperCase()} Chef` : 'Executive Head Chef');

  const handleLogout = async () => {
    onClose();
    await logout();
  };


  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.sheetContainer}>
          {/* Top Handle bar */}
          <View style={styles.dragHandle} />

          {/* Close button top right */}
          <Pressable onPress={onClose} style={styles.closeButton} hitSlop={10}>
            <MaterialCommunityIcons name="close" size={20} color={Colors.textPrimary} />
          </Pressable>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Profile Avatar & Header Identity */}
            <View style={styles.profileHeader}>
              <View style={styles.avatarWrapper}>
                <Image
                  source={{
                    uri: 'https://cdn-icons-png.flaticon.com/512/3461/3461980.png',
                  }}
                  style={styles.avatarImage}
                />
                <View
                  style={[
                    styles.statusBadgeDot,
                    { backgroundColor: isOnDuty ? Colors.success : Colors.textSecondary },
                  ]}
                />
              </View>

              <Text style={styles.chefNameText}>{activeChefName}</Text>
              <Text style={styles.roleText}>{activeRole}</Text>

              <View style={styles.hostelBadgeRow}>
                <MaterialCommunityIcons
                  name="office-building"
                  size={16}
                  color={Colors.primary}
                />
                <Text style={styles.hostelBadgeText}>{hostelAssigned}</Text>
              </View>
            </View>

            {/* Quick Chef Duty Toggle Switch */}
            <View style={styles.dutyCard}>
              <View style={styles.dutyLeft}>
                <MaterialCommunityIcons
                  name={isOnDuty ? 'chef-hat' : 'sleep'}
                  size={24}
                  color={isOnDuty ? Colors.primary : Colors.textSecondary}
                />
                <View>
                  <Text style={styles.dutyTitle}>Chef Duty Status</Text>
                  <Text style={styles.dutySubtitle}>
                    {isOnDuty ? 'Active in Kitchen' : 'Off Duty / Break'}
                  </Text>
                </View>
              </View>

              <Switch
                value={isOnDuty}
                onValueChange={onToggleStatus}
                trackColor={{ false: Colors.borderInput, true: Colors.primaryLight }}
                thumbColor={isOnDuty ? Colors.primary : Colors.textSecondary}
              />
            </View>

            {/* Chef Kitchen Statistics Grid */}
            <Text style={styles.sectionHeaderTitle}>Kitchen Stats</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <MaterialCommunityIcons
                  name="food-variant"
                  size={22}
                  color={Colors.primary}
                />
                <Text style={styles.statValue}>1,420 kg</Text>
                <Text style={styles.statLabel}>Prepared</Text>
              </View>

              <View style={styles.statCard}>
                <MaterialCommunityIcons
                  name="calendar-check-outline"
                  size={22}
                  color={Colors.primary}
                />
                <Text style={styles.statValue}>180 Days</Text>
                <Text style={styles.statLabel}>Active Duty</Text>
              </View>

              <View style={styles.statCard}>
                <MaterialCommunityIcons
                  name="star-outline"
                  size={22}
                  color={Colors.primary}
                />
                <Text style={styles.statValue}>4.9 ★</Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>
            </View>

            {/* Settings & Support Links */}
            <Text style={styles.sectionHeaderTitle}>Management</Text>
            <View style={styles.menuListCard}>
              <Pressable style={styles.menuRow}>
                <View style={styles.menuRowLeft}>
                  <MaterialCommunityIcons
                    name="bell-outline"
                    size={20}
                    color={Colors.textPrimary}
                  />
                  <Text style={styles.menuRowText}>Kitchen Alerts & Broadcasts</Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={20}
                  color={Colors.textSecondary}
                />
              </Pressable>

              <View style={ComponentStyles.dividerHorizontal} />

              <Pressable style={styles.menuRow}>
                <View style={styles.menuRowLeft}>
                  <MaterialCommunityIcons
                    name="headphones"
                    size={20}
                    color={Colors.textPrimary}
                  />
                  <Text style={styles.menuRowText}>Mess Admin Support</Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={20}
                  color={Colors.textSecondary}
                />
              </Pressable>
            </View>

            {/* Sign Out Button */}
            <Pressable
              style={({ pressed }) => [
                styles.signOutButton,
                pressed && styles.pressed,
              ]}
              onPress={handleLogout}
            >
              <MaterialCommunityIcons name="logout" size={18} color={Colors.danger} />
              <Text style={styles.signOutText}>Sign Out Chef Account</Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.tabBar,
    borderTopRightRadius: Radius.tabBar,
    paddingTop: Spacing.md,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    maxHeight: '85%',
    position: 'relative',
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: Radius.xs,
    backgroundColor: Colors.borderInput,
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  closeButton: {
    position: 'absolute',
    top: Spacing.lg,
    right: Spacing.xl,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  scrollContent: {
    paddingBottom: Spacing.lg,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  avatarWrapper: {
    position: 'relative',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: Colors.primary,
    padding: 2,
    backgroundColor: Colors.surface,
    marginBottom: Spacing.sm,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
  },
  statusBadgeDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: Colors.surface,
  },
  chefNameText: {
    fontSize: 19,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  roleText: {
    ...Typography.bodySecondary,
    marginTop: 2,
  },
  hostelBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    marginTop: Spacing.sm,
  },
  hostelBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  dutyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.background,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.xl,
  },
  dutyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  dutyTitle: {
    ...Typography.sectionTitle,
    fontSize: 14,
  },
  dutySubtitle: {
    ...Typography.bodySecondary,
    fontSize: 11,
    marginTop: 1,
  },
  sectionHeaderTitle: {
    ...Typography.sectionTitle,
    fontSize: 14,
    marginBottom: Spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCEBE1',
    gap: 4,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  menuListCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.xl,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  menuRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  menuRowText: {
    ...Typography.bodyPrimary,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: '#FEF2F2',
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  signOutText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.danger,
  },
  pressed: {
    opacity: 0.8,
  },
});
