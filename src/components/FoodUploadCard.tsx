import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  Alert,
  Modal,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors, Spacing, Radius, Shadows, Typography, ComponentStyles } from '../theme';
import { FoodItem, QuantityUnit } from '../types';

interface FoodUploadCardProps {
  item: FoodItem;
  canDelete?: boolean;
  onUpdate: (updates: Partial<FoodItem>) => void;
  onDelete?: () => void;
}

const UNIT_OPTIONS: { label: string; value: QuantityUnit; icon: keyof typeof MaterialCommunityIcons.glyphMap }[] = [
  { label: 'Kg (Kilogram)', value: 'kg', icon: 'scale-balance' },
  { label: 'Pieces (Pcs)', value: 'pieces', icon: 'shape-outline' },
  { label: 'Liters (L)', value: 'liters', icon: 'cup-water' },
];

export const FoodUploadCard: React.FC<FoodUploadCardProps> = ({
  item,
  canDelete = false,
  onUpdate,
  onDelete,
}) => {
  const [unitModalVisible, setUnitModalVisible] = useState(false);

  const handlePickImage = async () => {
    Alert.alert(
      'Upload Meal Image',
      'Choose image source:',
      [
        {
          text: 'Take Photo',
          onPress: async () => {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== 'granted') {
              Alert.alert('Permission Denied', 'Camera permission is required.');
              return;
            }
            const result = await ImagePicker.launchCameraAsync({
              allowsEditing: true,
              aspect: [4, 3],
              quality: 0.8,
            });
            if (!result.canceled && result.assets[0]?.uri) {
              onUpdate({ imageUri: result.assets[0].uri });
            }
          },
        },
        {
          text: 'Choose from Gallery',
          onPress: async () => {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== 'granted') {
              Alert.alert('Permission Denied', 'Gallery access is required.');
              return;
            }
            const result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ['images'],
              allowsEditing: true,
              aspect: [4, 3],
              quality: 0.8,
            });
            if (!result.canceled && result.assets[0]?.uri) {
              onUpdate({ imageUri: result.assets[0].uri });
            }
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const getDisplayUnitText = (unit?: string): string => {
    const u = (unit || 'kg').toLowerCase();
    if (u === 'pieces') return 'Pieces';
    if (u === 'liters' || u === 'liter') return 'Liters';
    return 'Kg';
  };

  const currentUnitVal = (item.unit || 'kg').toLowerCase();

  const handleSelectUnit = (unit: QuantityUnit) => {
    onUpdate({ unit });
    setUnitModalVisible(false);
  };

  return (
    <View style={styles.card}>
      {/* Top Centered Image Placeholder Container */}
      <Pressable onPress={handlePickImage} style={styles.imageContainer}>
        {item.imageUri ? (
          <Image source={{ uri: item.imageUri }} style={styles.uploadedImage} />
        ) : (
          <View style={styles.imagePlaceholderBox}>
            <MaterialCommunityIcons
              name="image-outline"
              size={46}
              color={Colors.primary}
            />
          </View>
        )}
      </Pressable>

      {/* Field 1: Food Name */}
      <View style={styles.fieldGroup}>
        <Text
          style={styles.fieldLabel}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
        >
          Food Name
        </Text>
        <TextInput
          style={ComponentStyles.textInput}
          value={item.name}
          onChangeText={(text) => onUpdate({ name: text })}
          placeholder="Enter food name"
          placeholderTextColor={Colors.placeholder}
        />
      </View>

      {/* Field 2: Quantity with attached selectable Unit selector */}
      <View style={styles.fieldGroup}>
        <Text
          style={styles.fieldLabel}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
        >
          Quantity
        </Text>
        <View style={ComponentStyles.inputWrapper}>
          <TextInput
            style={styles.quantityInput}
            value={item.quantity}
            onChangeText={(text) => onUpdate({ quantity: text })}
            placeholder="Enter quantity"
            placeholderTextColor={Colors.placeholder}
            keyboardType="numeric"
          />
          <Pressable
            onPress={() => setUnitModalVisible(true)}
            style={styles.unitSelectorBadge}
            accessibilityRole="button"
            accessibilityLabel={`Unit selector: ${getDisplayUnitText(item.unit)}. Tap to select unit.`}
          >
            <Text style={styles.unitText}>{getDisplayUnitText(item.unit)}</Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={14}
              color={Colors.primary}
            />
          </Pressable>
        </View>
      </View>

      {/* Unit Option Selection Modal */}
      <Modal
        visible={unitModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setUnitModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setUnitModalVisible(false)}
        >
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Unit</Text>
              <Pressable
                onPress={() => setUnitModalVisible(false)}
                hitSlop={10}
                style={styles.modalCloseBtn}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={18}
                  color={Colors.textSecondary}
                />
              </Pressable>
            </View>

            <View style={styles.optionsList}>
              {UNIT_OPTIONS.map((opt) => {
                const isSelected = currentUnitVal === opt.value;
                return (
                  <Pressable
                    key={opt.value}
                    onPress={() => handleSelectUnit(opt.value)}
                    style={({ pressed }) => [
                      styles.optionRow,
                      isSelected && styles.optionRowSelected,
                      pressed && styles.pressed,
                    ]}
                  >
                    <View style={styles.optionLeft}>
                      <MaterialCommunityIcons
                        name={opt.icon}
                        size={20}
                        color={isSelected ? Colors.primary : Colors.textSecondary}
                      />
                      <Text
                        style={[
                          styles.optionText,
                          isSelected && styles.optionTextSelected,
                        ]}
                      >
                        {opt.label}
                      </Text>
                    </View>

                    {isSelected && (
                      <MaterialCommunityIcons
                        name="check-circle"
                        size={18}
                        color={Colors.primary}
                      />
                    )}
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    ...ComponentStyles.cardBase,
  },
  imageContainer: {
    width: 70,
    height: 70,
    position: 'relative',
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryLight,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: Spacing.lg - 10,
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    borderRadius: Radius.xxl,
  },
  imagePlaceholderBox: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fieldGroup: {
    marginBottom: Spacing.md - 10,
  },
  fieldLabel: {
    ...Typography.fieldLabel,
    marginBottom: Spacing.xs,
  },
  quantityInput: {
    flex: 1,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    fontSize: 10,
    color: Colors.textPrimary,
  },
  unitText: {
    ...Typography.unitText,
  },
  unitSelectorBadge: {
    backgroundColor: Colors.primarySubtle,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderLeftWidth: 1,
    borderColor: Colors.borderInput,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minWidth: 30,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  modalCard: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: Colors.surface,
    borderRadius: Radius.sm,
    padding: Spacing.lg,
    ...Shadows.none,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
    paddingBottom: Spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  modalTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  modalCloseBtn: {
    padding: 2,
  },
  optionsList: {
    gap: Spacing.xs,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md - 2,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  optionRowSelected: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primaryBorder,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md - 2,
  },
  optionText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  optionTextSelected: {
    fontWeight: '700',
    color: Colors.primary,
  },
  pressed: {
    opacity: 0.8,
  },
});
