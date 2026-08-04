import React from 'react';
import {
  StyleSheet,
  Text,
  Pressable,
  ActivityIndicator,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Shadows, Typography } from '../theme';

interface PrimaryButtonProps {
  title: string;
  subtitle?: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  subtitle,
  onPress,
  isLoading = false,
  disabled = false,
  iconName = 'bell-outline',
}) => {
  const isInteractive = !isLoading && !disabled;

  return (
    <Pressable
      onPress={isInteractive ? onPress : undefined}
      style={({ pressed }) => [
        styles.button,
        !isInteractive && styles.disabled,
        pressed && isInteractive && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityState={{ disabled: !isInteractive, busy: isLoading }}
    >
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color={Colors.white} />
          <Text style={Typography.buttonTitle}>Updating...</Text>
        </View>
      ) : (
        <View style={styles.contentContainer}>
          <View style={styles.titleRow}>
            {iconName && (
              <MaterialCommunityIcons name={iconName} size={20} color={Colors.white} />
            )}
            <Text style={Typography.buttonTitle}>{title}</Text>
          </View>
          {subtitle && <Text style={Typography.buttonSubtitle}>{subtitle}</Text>}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.sm,
    paddingVertical: Spacing.lg - 7,
    paddingHorizontal: Spacing.xxl,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.none,
    marginHorizontal: Spacing.md,
    // marginBottom: Spacing.xl,
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xxs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  disabled: {
    opacity: 0.65,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
});
