import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors, Spacing, Radius, Shadows, Typography, ComponentStyles } from '../theme';
import { FoodItem } from '../types';

interface FoodUploadCardProps {
  item: FoodItem;
  canDelete?: boolean;
  onUpdate: (updates: Partial<FoodItem>) => void;
  onDelete?: () => void;
}

export const FoodUploadCard: React.FC<FoodUploadCardProps> = ({
  item,
  canDelete = false,
  onUpdate,
  onDelete,
}) => {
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

      {/* Field 2: Quantity with attached Unit badge */}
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
          <View style={ComponentStyles.unitBadge}>
            <Text style={styles.unitText}>kg</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    ...ComponentStyles.cardBase,
    marginBottom: Spacing.sm,
  },
  imageContainer: {
    width: 90,
    height: 90,
    position: 'relative',
    padding: 10,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primaryLight,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: Spacing.lg - 2,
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
  deleteBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: Radius.md,
    backgroundColor: Colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fieldGroup: {
    marginBottom: Spacing.md - 2,
  },
  fieldLabel: {
    ...Typography.fieldLabel,
    marginBottom: Spacing.xs,
  },
  quantityInput: {
    flex: 1,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: 10,
    color: Colors.textPrimary,
  },
  unitText: {
    ...Typography.unitText,
  },
});
