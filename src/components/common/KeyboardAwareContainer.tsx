import React from 'react';
import {
    StyleSheet,
    ViewStyle,
    KeyboardAvoidingView,
    ScrollView,
    Pressable,
    Keyboard,
    Platform,
    StyleProp,
} from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';

interface KeyboardAwareContainerProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    contentContainerStyle?: StyleProp<ViewStyle>;
    keyboardVerticalOffset?: number;
    scrollable?: boolean;
    edges?: Edge[];
}

/**
 * Reusable presentation container providing:
 * - Safe Area Inset Management
 * - Cross-platform KeyboardAvoidingView (padding on iOS, height on Android)
 * - Tap-outside soft keyboard dismissal (Keyboard.dismiss)
 * - Single-tap button response (keyboardShouldPersistTaps="handled")
 */
export const KeyboardAwareContainer: React.FC<KeyboardAwareContainerProps> = ({
    children,
    style,
    contentContainerStyle,
    keyboardVerticalOffset = 0,
    scrollable = true,
    edges = ['left', 'right'],
}) => {
    const content = scrollable ? (
        <ScrollView
            style={styles.scrollView}
            contentContainerStyle={contentContainerStyle}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
            {children}
        </ScrollView>
    ) : (
        children
    );

    return (
        <SafeAreaView style={[styles.safeArea, style]} edges={edges}>
            <Pressable
                style={styles.pressableBackdrop}
                onPress={Keyboard.dismiss}
                accessible={false}
            >
                <KeyboardAvoidingView
                    style={styles.keyboardAvoidingView}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={keyboardVerticalOffset}
                >
                    {content}
                </KeyboardAvoidingView>
            </Pressable>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    pressableBackdrop: {
        flex: 1,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
});
