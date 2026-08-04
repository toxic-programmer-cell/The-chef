import React, { useState } from 'react';
import { StyleSheet, View, Text, Pressable, Modal, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Shadows, Typography, ComponentStyles } from '../theme';
import { HostelInfo } from '../types';

interface HostelInfoCardProps {
  info: HostelInfo;
  onUpdate: (updates: Partial<HostelInfo>) => void;
}

const HOSTEL_OPTIONS = [
  'Hostel 1 (North Block)',
  'Hostel 2 (East Wing)',
  'Hostel 3 (Block B)',
  'Hostel 4 (West Wing)',
  'Hostel 5 (South Block)',
];

export const HostelInfoCard: React.FC<HostelInfoCardProps> = ({ info, onUpdate }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const currentHostel = info.hostelNumber || 'Hostel 3 (Block B)';

  const handleSelectHostel = (hostel: string) => {
    onUpdate({ hostelNumber: hostel });
    setModalVisible(false);
  };

  return (
    <>
      <Pressable
        onPress={() => setModalVisible(true)}
        style={({ pressed }) => [
          styles.cardContainer,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.leftGroup}>
          {/* Orange Building Icon Box */}
          <View style={ComponentStyles.iconBox}>
            <MaterialCommunityIcons
              name="office-building"
              size={34}
              color={Colors.primary}
            />
          </View>

          {/* Title & Subtitle */}
          <View style={styles.titleColumn}>
            <Text
              style={styles.titleText}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              Select Hostel
            </Text>
            <Text
              style={styles.subtitleText}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {currentHostel ? currentHostel : 'Choose hostel before uploading'}
            </Text>
          </View>
        </View>

        {/* Dropdown Chevron Arrow */}
        <MaterialCommunityIcons
          name="chevron-down"
          size={22}
          color={Colors.textPrimary}
        />
      </Pressable>

      {/* Hostel Selection Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Target Hostel</Text>
            <FlatList
              data={HOSTEL_OPTIONS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <Pressable
                  style={({ pressed }) => [
                    styles.optionRow,
                    item === currentHostel && styles.selectedOptionRow,
                    pressed && styles.pressed,
                  ]}
                  onPress={() => handleSelectHostel(item)}
                >
                  <MaterialCommunityIcons
                    name="office-building-marker-outline"
                    size={20}
                    color={item === currentHostel ? Colors.primary : Colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.optionText,
                      item === currentHostel && styles.selectedOptionText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.xs,
    // marginTop: 0,
    marginBottom: Spacing.xs + 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.none,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  titleColumn: {
    justifyContent: 'center',
    flex: 1,
  },
  titleText: {
    ...Typography.sectionTitle,
  },
  subtitleText: {
    ...Typography.bodySecondary,
    marginTop: 2,
  },
  pressed: {
    opacity: 0.8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.md,
  },
  modalContent: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xxl,
    width: '100%',
    maxWidth: 340,
    padding: Spacing.md,
    maxHeight: 320,
  },
  modalTitle: {
    ...Typography.buttonTitle,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md - 2,
    borderRadius: Radius.md,
    gap: Spacing.md,
  },
  selectedOptionRow: {
    backgroundColor: Colors.primaryLight,
  },
  optionText: {
    ...Typography.bodyPrimary,
  },
  selectedOptionText: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
