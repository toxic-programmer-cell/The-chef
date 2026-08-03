import { StyleSheet } from 'react-native';
import { Colors } from './colors';

export const Typography = StyleSheet.create({
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.headerText,
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.headerSubtitle,
    letterSpacing: -0.1,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bodyPrimary: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  bodySecondary: {
    fontSize: 10,
    fontWeight: '400',
    color: Colors.textSecondary,
  },
  buttonTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  buttonSubtitle: {
    fontSize: 12,
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  caption: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  dateText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  unitText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
});
