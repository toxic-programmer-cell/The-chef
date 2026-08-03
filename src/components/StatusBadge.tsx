import React from 'react';
import { StyleSheet, Text, Pressable, View } from 'react-native';
import { Colors, Radius, Spacing } from '../theme';
import { ChefStatus } from '../types';

interface StatusBadgeProps {
  status: ChefStatus;
  onToggle?: () => void;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, onToggle }) => {
  const isActive = status === 'On Duty' || status === 'active';

  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [
        styles.container,
        isActive ? styles.activeBg : styles.offlineBg,
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Status: ${isActive ? 'Active' : 'Offline'}. Tap to change.`}
    >
      <View style={styles.dotWrapper}>
        <View style={[styles.dot, isActive ? styles.activeDot : styles.offlineDot]} />
      </View>
      <Text style={[styles.text, isActive ? styles.activeText : styles.offlineText]}>
        {isActive ? 'Active' : 'Offline'}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  activeBg: {
    backgroundColor: Colors.successLight,
    borderColor: '#BBF7D0',
  },
  offlineBg: {
    backgroundColor: Colors.offlineLight,
    borderColor: '#FDE68A',
  },
  dotWrapper: {
    marginRight: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: Colors.success,
  },
  offlineDot: {
    backgroundColor: Colors.offline,
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  activeText: {
    color: Colors.successText,
  },
  offlineText: {
    color: Colors.offlineText,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
});
