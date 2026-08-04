import React from 'react';
import { StyleSheet, Text, Pressable } from 'react-native';
import { Colors, Spacing, Radius, Typography } from '../theme';

interface AddFoodButtonProps {
  onPress: () => void;
}

export const AddFoodButton: React.FC<AddFoodButtonProps> = ({ onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel="Add more food items"
    >
      <Text style={styles.buttonText}>+ Add More</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.sm,
    paddingVertical: Spacing.lg - 4,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
    marginHorizontal: Spacing.md,
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
  },
  buttonText: {
    ...Typography.sectionTitle,
    color: Colors.primary,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
});
