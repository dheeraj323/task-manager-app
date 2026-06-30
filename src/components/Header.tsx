/**
 * components/Header.tsx
 *
 * App header component with title and optional action buttons.
 * Used at the top of each screen.
 */

import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {useThemeStore} from '../store/themeStore';
import {useAuthStore} from '../store/authStore';
import {getTheme, spacing, borderRadius} from '../theme';
import {MESSAGES} from '../constants';
import ThemeToggle from './ThemeToggle';
import {LogOutIcon} from './Icons';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: () => void;
  rightIcon?: string;
  rightLabel?: string;
  showThemeToggle?: boolean;
  showLogout?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
  rightIcon,
  rightLabel,
  showThemeToggle = true,
  showLogout = true,
}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);
  const {isLoggedIn, logout, user} = useAuthStore();
  const [greeting, setGreeting] = useState('Good Morning');

  // Dynamic greeting based on time of day
  useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) {
      setGreeting('Good Morning');
    } else if (hours < 17) {
      setGreeting('Good Afternoon');
    } else {
      setGreeting('Good Evening');
    }
  }, []);

  const handleLogout = () => {
    Alert.alert(
      MESSAGES.LOGOUT_CONFIRM_TITLE,
      MESSAGES.LOGOUT_CONFIRM_MESSAGE,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => logout(),
        },
      ],
    );
  };

  const userInitial = (user?.name || 'Dheeraj').charAt(0).toUpperCase();

  return (
    <View style={[styles.header, {backgroundColor: theme.colors.background}]}>
      <View style={styles.leftSection}>
        {/* Back Button */}
        {showBack && onBack && (
          <TouchableOpacity
            onPress={onBack}
            style={[styles.backButton, {backgroundColor: theme.colors.surface}]}
            activeOpacity={0.7}>
            <Text style={[styles.backIcon, {color: theme.colors.text}]}>←</Text>
          </TouchableOpacity>
        )}

        <View style={styles.titleContainer}>
          {!showBack ? (
            // Premium two-line home greeting
            <>
              <Text style={[styles.greetingText, {color: theme.colors.textSecondary}]}>
                {greeting}
              </Text>
              <Text style={[styles.userNameText, {color: theme.colors.text}]}>
                {user?.name || 'Dheeraj'}
              </Text>
            </>
          ) : (
            // Standard title for other screens
            <Text style={[styles.title, {color: theme.colors.text}]}>
              {title}
            </Text>
          )}
        </View>
      </View>

      {/* Right Actions */}
      <View style={styles.rightSection}>
        {showThemeToggle && <ThemeToggle />}

        {isLoggedIn && showLogout && (
          <TouchableOpacity
            onPress={handleLogout}
            style={[styles.logoutButton, {backgroundColor: theme.colors.surface}]}
            activeOpacity={0.7}>
            <LogOutIcon size={18} color={theme.colors.text} />
          </TouchableOpacity>
        )}

        {/* Profile Avatar */}
        {isLoggedIn && !showBack && (
          <View
            style={[
              styles.avatar,
              {
                backgroundColor: theme.colors.primary + '15',
                borderColor: theme.colors.primary + '30',
              },
            ]}>
            <Text style={[styles.avatarText, {color: theme.colors.primary}]}>
              {userInitial}
            </Text>
          </View>
        )}

        {rightAction && (
          <TouchableOpacity
            onPress={rightAction}
            style={[
              styles.rightButton,
              {backgroundColor: theme.colors.surface},
            ]}
            activeOpacity={0.7}>
            {rightIcon && <Text style={styles.rightIcon}>{rightIcon}</Text>}
            {rightLabel && (
              <Text style={[styles.rightLabel, {color: theme.colors.error}]}>
                {rightLabel}
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: 48,
    paddingBottom: spacing.lg,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  backIcon: {
    fontSize: 18,
    fontWeight: '600',
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  greetingText: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.2,
    opacity: 0.7,
  },
  userNameText: {
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -1.0,
    lineHeight: 42,
    marginTop: 4,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: 4,
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
  },
  rightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 10,
  },
  rightIcon: {
    fontSize: 18,
    marginRight: 4,
  },
  rightLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Header;
