import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import { Colors, Spacing, Radius, Shadows } from '../theme';

interface TabItem {
  key: string;
  label: string;
  route: string;
  renderIcon: (active: boolean) => React.ReactNode;
}

export const BottomNavigation: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();

  const tabs: TabItem[] = [
    {
      key: 'home',
      label: 'Home',
      route: '/',
      renderIcon: (active) => (
        <MaterialCommunityIcons
          name={active ? 'home' : 'home-outline'}
          size={22}
          color={active ? Colors.primary : Colors.textSecondary}
        />
      ),
    },
    {
      key: 'menu',
      label: 'Menu',
      route: '/menu',
      renderIcon: (active) => (
        <MaterialCommunityIcons
          name="silverware-fork-knife"
          size={22}
          color={active ? Colors.primary : Colors.textSecondary}
        />
      ),
    },
    {
      key: 'history',
      label: 'History',
      route: '/history',
      renderIcon: (active) => (
        <MaterialCommunityIcons
          name="history"
          size={22}
          color={active ? Colors.primary : Colors.textSecondary}
        />
      ),
    },
  ];

  return (
    <View style={styles.navContainer}>
      <View style={styles.innerBar}>
        {tabs.map((tab) => {
          const isActive =
            pathname === tab.route ||
            (tab.route === '/' &&
              (pathname === '/index' || pathname === '' || pathname === '/(tabs)'));

          return (
            <Pressable
              key={tab.key}
              onPress={() => router.push(tab.route as any)}
              style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <View style={styles.iconWrapper}>
                {tab.renderIcon(isActive)}
              </View>

              <Text
                style={[
                  styles.label,
                  isActive ? styles.activeLabel : styles.inactiveLabel,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.75}
              >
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
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.tabBar,
    borderTopRightRadius: Radius.tabBar,
    borderTopWidth: 1,
    borderColor: Colors.border,
    ...Shadows.floating,
  },
  innerBar: {
    flexDirection: 'row',
    height: 60,
    paddingHorizontal: Spacing.md,
    // paddingBottom: 6,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  iconWrapper: {
    marginBottom: 1,
  },
  label: {
    fontSize: 10,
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
