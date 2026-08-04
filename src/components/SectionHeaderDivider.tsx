import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing } from '../theme';

interface SectionHeaderDividerProps {
  title: string;
}

export const SectionHeaderDivider: React.FC<SectionHeaderDividerProps> = ({ title }) => {
  return (
    <View style={styles.headerDividerContainer}>
      <LinearGradient
        colors={['transparent', 'rgba(234, 88, 12, 0.75)']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.lineGradient}
      />
      <View style={styles.dot} />
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.dot} />
      <LinearGradient
        colors={['rgba(234, 88, 12, 0.75)', 'transparent']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.lineGradient}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  headerDividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Spacing.md,
    marginTop: Spacing.xs,
    marginBottom: Spacing.sm + 2,
  },
  lineGradient: {
    flex: 1,
    height: 1.5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  headerTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: 1.2,
    marginHorizontal: Spacing.md,
    textTransform: 'uppercase',
  },
});
