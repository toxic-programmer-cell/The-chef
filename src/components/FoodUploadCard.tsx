import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { Feather, Ionicons, MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors, Radii, Spacing } from '../theme/colors';
import { FoodItem } from '../types';

interface FoodUploadCardProps {
  item: FoodItem;
  canDelete: boolean;
  onUpdate: (updates: Partial<FoodItem>) => void;
  onDelete: () => void;
}

export const FoodUploadCard: React.FC<FoodUploadCardProps> = ({
  item,
  canDelete,
  onUpdate,
  onDelete,
}) => {
  const { width } = useWindowDimensions();
  const isSmallDevice = width < 380;
  const formattedNumber = item.itemNumber < 10 ? `#0${item.itemNumber}` : `#${item.itemNumber}`;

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
              Alert.alert('Permission Denied', 'Camera permission is required to take photos.');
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
              Alert.alert('Permission Denied', 'Gallery access is required to select photos.');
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
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      { cancelable: true }
    );
  };

  const handleRemoveImage = () => {
    onUpdate({ imageUri: null });
  };

  return (
    <View style={[styles.card, isSmallDevice && styles.smallCardPadding]}>
      {/* Top Header Row */}
      <View style={styles.cardHeader}>
        <View style={styles.numberBadge}>
          <Text
            style={styles.numberBadgeText}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            {formattedNumber}
          </Text>
        </View>

        {canDelete && (
          <Pressable
            onPress={onDelete}
            style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
            accessibilityLabel={`Delete food item ${formattedNumber}`}
          >
            <Feather name="trash-2" size={isSmallDevice ? 13 : 15} color={Colors.danger} />
          </Pressable>
        )}
      </View>

      {/* Image Container */}
      <View style={styles.imageSection}>
        {item.imageUri ? (
          <View style={styles.previewContainer}>
            <Image source={{ uri: item.imageUri }} style={styles.imagePreview} resizeMode="cover" />
            <View style={styles.imageOverlayButtons}>
              <Pressable onPress={handlePickImage} style={styles.overlayChangeBtn}>
                <Feather name="refresh-cw" size={11} color={Colors.textWhite} />
                <Text style={styles.overlayBtnText} numberOfLines={1}>Change</Text>
              </Pressable>
              <Pressable onPress={handleRemoveImage} style={styles.overlayRemoveBtn}>
                <Ionicons name="close" size={13} color={Colors.textWhite} />
              </Pressable>
            </View>
          </View>
        ) : (
          <Pressable
            onPress={handlePickImage}
            style={({ pressed }) => [
              styles.dashedPlaceholder,
              pressed && styles.placeholderPressed,
            ]}
          >
            <View style={styles.cameraIconCircle}>
              <Feather name="camera" size={16} color={Colors.primary} />
            </View>
            <Text
              style={styles.placeholderTitle}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}
            >
              Add Photo
            </Text>
            <Text
              style={styles.placeholderSubtitle}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}
            >
              Camera or Gallery
            </Text>
          </Pressable>
        )}
      </View>

      {/* Form Fields */}
      <View style={styles.formContainer}>
        {/* Food Name Field */}
        <View style={styles.fieldGroup}>
          <Text
            style={styles.fieldLabel}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Food Name
          </Text>
          <View style={styles.inputWrapper}>
            <MaterialIcons
              name="restaurant-menu"
              size={14}
              color={Colors.textSecondary}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.textInput}
              value={item.name}
              onChangeText={(text) => onUpdate({ name: text })}
              placeholder="e.g. Paneer"
              placeholderTextColor={Colors.textMuted}
            />
          </View>
        </View>

        {/* Quantity Field */}
        <View style={styles.fieldGroup}>
          <Text
            style={styles.fieldLabel}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Quantity
          </Text>
          <View style={styles.inputWrapper}>
            <Feather
              name="hash"
              size={14}
              color={Colors.textSecondary}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.textInput}
              value={item.quantity}
              onChangeText={(text) => onUpdate({ quantity: text })}
              placeholder="e.g. 250 Plates"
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
    padding: Spacing.sm + 2,
    marginBottom: Spacing.sm,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    width: '100%',
    overflow: 'hidden',
  },
  smallCardPadding: {
    padding: Spacing.xs + 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs + 2,
  },
  numberBadge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.xs + 2,
    paddingVertical: 2,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
  },
  numberBadgeText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  deleteButton: {
    width: 26,
    height: 26,
    borderRadius: Radii.full,
    backgroundColor: Colors.dangerLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageSection: {
    marginBottom: Spacing.xs + 2,
    width: '100%',
    overflow: 'hidden',
  },
  dashedPlaceholder: {
    width: '100%',
    minHeight: 82,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radii.md,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    backgroundColor: '#FAFAFC',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
    overflow: 'hidden',
  },
  placeholderPressed: {
    backgroundColor: '#FFF7ED',
    borderColor: Colors.primaryBorder,
  },
  cameraIconCircle: {
    width: 30,
    height: 30,
    borderRadius: Radii.full,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FFEDD5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  placeholderTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#334155',
    textAlign: 'center',
  },
  placeholderSubtitle: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 1,
    textAlign: 'center',
  },
  previewContainer: {
    width: '100%',
    height: 95,
    borderRadius: Radii.md,
    overflow: 'hidden',
    position: 'relative',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
  },
  imageOverlayButtons: {
    position: 'absolute',
    bottom: Spacing.xs,
    right: Spacing.xs,
    flexDirection: 'row',
    gap: 4,
  },
  overlayChangeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(17, 24, 39, 0.82)',
    paddingHorizontal: Spacing.xs + 2,
    paddingVertical: 3,
    borderRadius: Radii.sm,
  },
  overlayBtnText: {
    color: Colors.textWhite,
    fontSize: 10,
    fontWeight: '600',
  },
  overlayRemoveBtn: {
    width: 22,
    height: 22,
    backgroundColor: 'rgba(239, 68, 68, 0.85)',
    borderRadius: Radii.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  formContainer: {
    gap: Spacing.xs,
    width: '100%',
  },
  fieldGroup: {
    gap: 2,
    width: '100%',
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginLeft: 1,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: Spacing.xs + 2,
    height: 36,
    width: '100%',
    overflow: 'hidden',
  },
  inputIcon: {
    marginRight: 4,
  },
  textInput: {
    flex: 1,
    fontSize: 11,
    color: Colors.textPrimary,
    fontWeight: '500',
    paddingVertical: 0,
  },
  pressed: {
    opacity: 0.8,
  },
});
