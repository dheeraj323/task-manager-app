/**
 * components/ThemeToggle.tsx
 *
 * A premium sun/moon toggle button for switching themes.
 * Uses custom vector-like icons for a clean, modern look.
 * Inspired by Linear, Apple, and Material 3 design systems.
 */

import React from 'react';
import {TouchableOpacity, View, StyleSheet, Platform} from 'react-native';
import {useThemeStore} from '../store/themeStore';
import {getTheme} from '../theme';

/** Crescent Moon Icon — mathematically perfect crescent with sharp tips */
const MoonIcon: React.FC<{size: number; color: string; bgColor: string}> = ({size, color, bgColor}) => {
  const moonSize = size * 0.72;
  return (
    <View style={{width: size, height: size, justifyContent: 'center', alignItems: 'center'}}>
      <View style={{width: moonSize, height: moonSize, position: 'relative'}}>
        {/* Outer Moon Body (Filled) */}
        <View
          style={{
            width: moonSize,
            height: moonSize,
            borderRadius: moonSize / 2,
            backgroundColor: color,
          }}
        />
        {/* Inner Mask (Filled with background color to create a sharp crescent) */}
        <View
          style={{
            position: 'absolute',
            top: -moonSize * 0.1,
            left: moonSize * 0.28,
            width: moonSize,
            height: moonSize,
            borderRadius: moonSize / 2,
            backgroundColor: bgColor,
          }}
        />
      </View>
    </View>
  );
};

/** Sun Icon — outlined, white, with rays */
const SunIcon: React.FC<{size: number; color: string}> = ({size, color}) => {
  const rayLength = size * 0.15;
  const rayWidth = 2;
  const centerOffset = size * 0.38;

  return (
    <View style={{width: size, height: size, justifyContent: 'center', alignItems: 'center'}}>
      {/* Center circle */}
      <View
        style={{
          width: size * 0.4,
          height: size * 0.4,
          borderRadius: size * 0.2,
          borderWidth: 2,
          borderColor: color,
          backgroundColor: 'transparent',
        }}
      />
      {/* Rays — 8 directions */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * centerOffset;
        const y = Math.sin(rad) * centerOffset;
        return (
          <View
            key={angle}
            style={{
              position: 'absolute',
              width: rayLength,
              height: rayWidth,
              backgroundColor: color,
              borderRadius: 1,
              left: size / 2 - rayLength / 2 + x,
              top: size / 2 - rayWidth / 2 + y,
              transform: [{rotate: `${angle}deg`}],
            }}
          />
        );
      })}
    </View>
  );
};

const ThemeToggle: React.FC = () => {
  const {mode, toggleTheme} = useThemeStore();
  const theme = getTheme(mode);

  const isLight = mode === 'light';
  const buttonBg = isLight ? '#FFFFFF' : '#1E2430';

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      activeOpacity={0.7}
      style={[
        styles.button,
        {
          backgroundColor: buttonBg,
          borderColor: isLight ? '#ECECEC' : '#2D3545',
          ...Platform.select({
            ios: {
              shadowColor: '#000000',
              shadowOffset: {width: 0, height: 2},
              shadowOpacity: isLight ? 0.06 : 0.3,
              shadowRadius: 8,
            },
            android: {
              elevation: isLight ? 3 : 6,
            },
          }),
        },
      ]}>
      {isLight ? (
        <MoonIcon size={20} color="#0F172A" bgColor={buttonBg} />
      ) : (
        <SunIcon size={20} color="#F1F5F9" />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ThemeToggle;

