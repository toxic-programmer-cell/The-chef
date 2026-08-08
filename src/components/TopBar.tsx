import React, { useState } from 'react';
import { StyleSheet, View, Text, Pressable, Image } from 'react-native';
import { Colors, Spacing, Radius, Shadows, Typography } from '../theme';
import { ChefStatus } from '../types';
import { ProfileModal } from './ProfileModal';
import { useAuth } from '../auth/useAuth';

interface TopBarProps {
  title?: string;
  subtitle?: string;
  chefName?: string;
  status: ChefStatus;
  unreadCount?: number;
  onToggleStatus: () => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  title = 'Chef Side',
  subtitle,
  chefName,
  status,
  onToggleStatus,
  onProfilePress,
}) => {
  const { currentUser } = useAuth();
  const [profileModalVisible, setProfileModalVisible] = useState(false);

  const DEFAULT_AVATAR = 'https://cdn-icons-png.flaticon.com/512/3461/3461980.png';

  const avatarUri =
    currentUser?.avatarUrl && currentUser.avatarUrl.trim() !== ''
      ? currentUser.avatarUrl
      : currentUser?.avatar_url && currentUser.avatar_url.trim() !== ''
      ? currentUser.avatar_url
      : DEFAULT_AVATAR;

  const activeChefName = currentUser?.name || chefName || 'Chef Marco Rossi';

  const handleAvatarPress = () => {
    setProfileModalVisible(true);
    if (onProfilePress) {
      onProfilePress();
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const displaySubtitle = subtitle || `${getGreeting()}, Chef! 👋`;

  return (
    <>
      <View style={styles.outerWrapper}>
        <View style={styles.cardContainer}>
          {/* Left: App Title & Subtitle */}
          <View style={styles.leftSection}>
            <Text
              style={styles.appTitle}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {title}
            </Text>
            <Text
              style={styles.subtitleText}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {displaySubtitle}
            </Text>
          </View>

          {/* Right: Avatar with Orange Ring */}
          <View style={styles.rightSection}>
            <Pressable
              onPress={handleAvatarPress}
              style={({ pressed }) => [
                styles.avatarRing,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.avatarInnerContainer}>
                <Image
                  source={{
                    uri: avatarUri,
                  }}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              </View>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Interactive Chef Profile Modal */}
      <ProfileModal
        visible={profileModalVisible}
        onClose={() => setProfileModalVisible(false)}
        chefName={activeChefName}
        status={status}
        onToggleStatus={onToggleStatus}
      />
    </>
  );
};

const styles = StyleSheet.create({
  outerWrapper: {
    paddingTop: Spacing.xs,
    paddingBottom: 5,
    paddingHorizontal: 10,
    backgroundColor: Colors.cardBackground,
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.headerBackground,
    borderRadius: Radius.header,
    paddingHorizontal: Spacing.lg + 2,
    paddingVertical: Spacing.md + 2,
    ...Shadows.headerCard,
  },
  leftSection: {
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 3,
    flex: 1,
  },
  appTitle: {
    ...Typography.headerTitle,
  },
  subtitleText: {
    ...Typography.headerSubtitle,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarRing: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2.5,
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInnerContainer: {
    width: '100%',
    height: '100%',
    borderRadius: Radius.header,
    overflow: 'hidden',
    backgroundColor: Colors.primarySubtle,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
});
