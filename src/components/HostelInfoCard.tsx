import React from 'react';
import { StyleSheet, View, Text, TextInput, useWindowDimensions } from 'react-native';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Radii, Spacing } from '../theme/colors';
import { HostelInfo } from '../types';

interface HostelInfoCardProps {
  info: HostelInfo;
  onUpdate: (updates: Partial<HostelInfo>) => void;
}

export const HostelInfoCard: React.FC<HostelInfoCardProps> = ({ info, onUpdate }) => {
  const { width } = useWindowDimensions();
  const isSmallDevice = width < 380;

  return (
    <View style={styles.card}>
      {/* Header Row */}
      <View style={styles.cardHeader}>
        <View style={styles.iconContainer}>
          <FontAwesome5 name="building" size={16} color={Colors.primary} />
        </View>
        <View style={styles.headerTitleCol}>
          <Text style={styles.cardTitle} numberOfLines={1}>Hostel Distribution</Text>
          <Text style={styles.cardSubtitle} numberOfLines={1}>Assign target hostel and student count</Text>
        </View>
      </View>

      {/* Two Inputs Container */}
      <View style={[styles.inputsRow, isSmallDevice && styles.inputsColumn]}>
        {/* Hostel Number Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.fieldLabel} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
            Hostel Number
          </Text>
          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons
              name="office-building-marker-outline"
              size={16}
              color={Colors.textSecondary}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.textInput}
              value={info.hostelNumber}
              onChangeText={(text) => onUpdate({ hostelNumber: text })}
              placeholder="e.g. Hostel 4"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        {/* Total Students Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.fieldLabel} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
            Total Students
          </Text>
          <View style={styles.inputWrapper}>
            <Ionicons
              name="people-outline"
              size={16}
              color={Colors.textSecondary}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.textInput}
              value={info.totalStudents}
              onChangeText={(text) => onUpdate({ totalStudents: text })}
              placeholder="e.g. 450"
              keyboardType="numeric"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Radii.card,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
    marginBottom: Spacing.sm + 4,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: Radii.md,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  headerTitleCol: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.2,
  },
  cardSubtitle: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  inputsRow: {
    flexDirection: 'row',
    gap: Spacing.sm + 2,
  },
  inputsColumn: {
    flexDirection: 'column',
  },
  inputGroup: {
    flex: 1,
    gap: Spacing.xs,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginLeft: 2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: Spacing.sm + 2,
    height: 42,
    overflow: 'hidden',
  },
  inputIcon: {
    marginRight: Spacing.xs + 2,
  },
  textInput: {
    flex: 1,
    fontSize: 13,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
});
