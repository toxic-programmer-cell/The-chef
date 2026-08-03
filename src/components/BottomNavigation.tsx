import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import { Colors, Radii, Spacing } from '../theme/colors';

interface TabItem {
  key: string;
  label: string;
  route: string;
  icon: (active: boolean) => React.ReactNode;
}

export const BottomNavigation: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const tabs: TabItem[] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      route: '/',
      icon: (active) => (
        <Feather
          name="grid"
          size={20}
          color={active ? Colors.primary : Colors.textSecondary}
        />
      ),
    },
    {
      key: 'menu',
      label: 'Menu',
      route: '/menu',
      icon: (active) => (
        <MaterialCommunityIcons
          name="book-open-outline"
          size={22}
          color={active ? Colors.primary : Colors.textSecondary}
        />
      ),
    },
    {
      key: 'history',
      label: 'History',
      route: '/history',
      icon: (active) => (
        <Feather
          name="clock"
          size={20}
          color={active ? Colors.primary : Colors.textSecondary}
        />
      ),
    },
  ];

  return (
    <View style={styles.navContainer}>
      <View style={styles.innerBar}>
        {tabs.map((tab) => {
          // Determine if tab is active
          const isActive =
            pathname === tab.route ||
            (tab.route === '/' && (pathname === '/index' || pathname === '' || pathname === '/(tabs)'));

          return (
            <Pressable
              key={tab.key}
              onPress={() => router.push(tab.route as any)}
              style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              {/* Active Top Indicator */}
              {isActive && <View style={styles.topIndicator} />}

              <View style={[styles.iconWrapper, isActive && styles.activeIconWrapper]}>
                {tab.icon(isActive)}
              </View>

              <Text style={[styles.label, isActive ? styles.activeLabel : styles.inactiveLabel]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navContainer: {
    backgroundColor: Colors.cardBackground,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 8,
    borderTopWidth: 1,
    borderColor: Colors.borderLight,
  },
  innerBar: {
    flexDirection: 'row',
    height: 64,
    paddingHorizontal: Spacing.xs,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    position: 'relative',
  },
  topIndicator: {
    position: 'absolute',
    top: 0,
    width: 32,
    height: 3,
    backgroundColor: Colors.primary,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  iconWrapper: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: Radii.full,
    marginBottom: 2,
  },
  activeIconWrapper: {
    backgroundColor: Colors.primaryLight,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
  },
  activeLabel: {
    color: Colors.primary,
    fontWeight: '700',
  },
  inactiveLabel: {
    color: Colors.textSecondary,
  },
  pressed: {
    opacity: 0.75,
  },
});
