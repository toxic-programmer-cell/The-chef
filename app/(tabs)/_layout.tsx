import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Slot } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomNavigation } from '../../src/components/BottomNavigation';
import { ToastNotification } from '../../src/components/ToastNotification';
import { useChefStore } from '../../src/store/useChefStore';
import { Colors } from '../../src/theme/colors';
import { TopBar } from '../../src/components/TopBar';

export default function TabsLayout() {
  const { toastMessage, toastType, hideToast } = useChefStore();
  const {
    chefStatus,
    toggleChefStatus,
    unreadNotifications,
    clearNotifications,
    showToast,
  } = useChefStore();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        <TopBar
          chefName="Chef Marco"
          status={chefStatus}
          unreadCount={unreadNotifications}
          onToggleStatus={toggleChefStatus}
          onNotificationPress={() => {
            clearNotifications();
            showToast('Notifications cleared.', 'success');
          }}
        />
        <ToastNotification
          message={toastMessage}
          type={toastType}
          onClose={hideToast}
        />
        <View style={styles.content}>
          <Slot />
        </View>
        <BottomNavigation />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
  },
  container: {
    flex: 1,
    position: 'relative',
  },
  content: {
    flex: 1,
  },
});
