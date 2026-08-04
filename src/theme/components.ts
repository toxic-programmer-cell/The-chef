import { StyleSheet } from 'react-native';
import { Colors } from './colors';
import { Radius } from './radius';
import { Spacing } from './spacing';
import { Shadows } from './shadows';

export const ComponentStyles = StyleSheet.create({
  // Card Containers
  cardBase: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.card,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.none,
  },
  cardBordered: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md + 4,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.none,
  },
  // Icon Containers
  iconBox: {
    width: 44,
    height: 44,
    // borderRadius: Radius.md + 2,
    // backgroundColor: Colors.primarySubtle,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Text Inputs
  textInput: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderInput,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 1,
    fontSize: 10,
    color: Colors.textPrimary,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderInput,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  // Badges & Pills
  unitBadge: {
    backgroundColor: Colors.primarySubtle,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 1,
    borderLeftWidth: 1,
    borderColor: Colors.borderInput,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Dividers
  dividerVertical: {
    width: 1,
    height: 32,
    backgroundColor: Colors.border,
    marginRight: Spacing.lg,
  },
  dividerHorizontal: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
  },
});
