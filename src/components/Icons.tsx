/**
 * components/Icons.tsx
 *
 * Premium, clean vector-like icons built using pure React Native Views.
 * Provides sharp, scalable, and modern outlined designs without native dependencies.
 */

import React from 'react';
import {View, StyleSheet} from 'react-native';

interface IconProps {
  size?: number;
  color?: string;
}

export const LogoIcon: React.FC<IconProps> = ({size = 48, color = '#6366F1'}) => {
  const innerSize = size * 0.4;
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.28,
          backgroundColor: color,
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: color,
          shadowOffset: {width: 0, height: 4},
          shadowOpacity: 0.3,
          shadowRadius: 6,
          elevation: 4,
        }}>
        <View
          style={{
            width: innerSize,
            height: innerSize * 1.8,
            borderBottomWidth: size * 0.08,
            borderRightWidth: size * 0.08,
            borderColor: '#FFFFFF',
            borderRadius: size * 0.03,
            transform: [{rotate: '40deg'}, {translateY: -size * 0.05}],
          }}
        />
      </View>
    </View>
  );
};

export const MailIcon: React.FC<IconProps> = ({size = 20, color = '#6B7280'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size,
          height: size * 0.75,
          borderWidth: 1.5,
          borderColor: color,
          borderRadius: 4,
          overflow: 'hidden',
          justifyContent: 'flex-start',
        }}>
        <View
          style={{
            position: 'absolute',
            top: -size * 0.38,
            left: size * 0.15,
            width: size * 0.7,
            height: size * 0.7,
            borderWidth: 1.5,
            borderColor: color,
            transform: [{rotate: '45deg'}],
          }}
        />
      </View>
    </View>
  );
};

export const LockIcon: React.FC<IconProps> = ({size = 20, color = '#6B7280'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 0.6,
          height: size * 0.5,
          borderWidth: 1.5,
          borderColor: color,
          borderTopLeftRadius: size * 0.3,
          borderTopRightRadius: size * 0.3,
          borderBottomWidth: 0,
          marginBottom: -1.5,
          zIndex: 1,
        }}
      />
      <View
        style={{
          width: size * 0.8,
          height: size * 0.58,
          borderWidth: 1.5,
          borderColor: color,
          borderRadius: 4.5,
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2,
          backgroundColor: 'transparent',
        }}>
        <View
          style={{
            width: 3,
            height: 3,
            borderRadius: 1.5,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
};

export const EyeIcon: React.FC<IconProps> = ({size = 20, color = '#6B7280'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 1.1,
          height: size * 0.65,
          borderWidth: 1.5,
          borderColor: color,
          borderRadius: size * 0.32,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View
          style={{
            width: size * 0.32,
            height: size * 0.32,
            borderRadius: size * 0.16,
            borderWidth: 1.5,
            borderColor: color,
            backgroundColor: 'transparent',
          }}
        />
      </View>
    </View>
  );
};

export const EyeOffIcon: React.FC<IconProps> = ({size = 20, color = '#6B7280'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 1.1,
          height: size * 0.65,
          borderWidth: 1.5,
          borderColor: color,
          borderRadius: size * 0.32,
          justifyContent: 'center',
          alignItems: 'center',
          opacity: 0.85,
        }}>
        <View
          style={{
            width: size * 0.32,
            height: size * 0.32,
            borderRadius: size * 0.16,
            borderWidth: 1.5,
            borderColor: color,
          }}
        />
      </View>
      <View
        style={{
          position: 'absolute',
          width: size * 1.3,
          height: 1.5,
          backgroundColor: color,
          transform: [{rotate: '-45deg'}],
        }}
      />
    </View>
  );
};

export const InfoIcon: React.FC<IconProps> = ({size = 18, color = '#6366F1'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 1.5,
          borderColor: color,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View
          style={{
            width: 2,
            height: 2,
            borderRadius: 1,
            backgroundColor: color,
            marginBottom: 2,
          }}
        />
        <View
          style={{
            width: 1.8,
            height: size * 0.35,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
};

export const ArrowRightIcon: React.FC<IconProps> = ({size = 16, color = '#FFFFFF'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 0.75,
          height: 1.8,
          backgroundColor: color,
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: size * 0.12,
          width: size * 0.38,
          height: size * 0.38,
          borderTopWidth: 1.8,
          borderRightWidth: 1.8,
          borderColor: color,
          transform: [{rotate: '45deg'}],
        }}
      />
    </View>
  );
};

export const LogOutIcon: React.FC<IconProps> = ({size = 20, color = '#6B7280'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 0.65,
          height: size * 0.85,
          borderWidth: 2,
          borderColor: color,
          borderRightWidth: 0,
          borderTopLeftRadius: 3,
          borderBottomLeftRadius: 3,
          justifyContent: 'center',
          alignItems: 'flex-end',
          marginRight: size * 0.15,
        }}
      />
      <View
        style={{
          position: 'absolute',
          right: 0,
          width: size * 0.6,
          height: 2,
          backgroundColor: color,
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}>
        <View
          style={{
            position: 'absolute',
            right: 0,
            width: size * 0.25,
            height: size * 0.25,
            borderTopWidth: 2,
            borderRightWidth: 2,
            borderColor: color,
            transform: [{rotate: '45deg'}],
          }}
        />
      </View>
    </View>
  );
};

export const SearchIcon: React.FC<IconProps> = ({size = 20, color = '#6B7280'}) => {
  const circleSize = size * 0.62;
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: circleSize,
          height: circleSize,
          borderRadius: circleSize / 2,
          borderWidth: 2,
          borderColor: color,
          backgroundColor: 'transparent',
          position: 'absolute',
          top: 1,
          left: 1,
        }}
      />
      <View
        style={{
          position: 'absolute',
          bottom: 2,
          right: 2,
          width: size * 0.35,
          height: 2,
          backgroundColor: color,
          transform: [{rotate: '45deg'}],
          borderRadius: 1,
        }}
      />
    </View>
  );
};

export const TrashIcon: React.FC<IconProps> = ({size = 20, color = '#EF4444'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 0.8,
          height: 2,
          backgroundColor: color,
          borderRadius: 1,
          marginBottom: 1,
        }}
      />
      <View
        style={{
          width: size * 0.35,
          height: 2,
          borderWidth: 2,
          borderColor: color,
          borderBottomWidth: 0,
          borderTopLeftRadius: 2.5,
          borderTopRightRadius: 2.5,
          marginBottom: 0.5,
        }}
      />
      <View
        style={{
          width: size * 0.62,
          height: size * 0.65,
          borderWidth: 2,
          borderColor: color,
          borderBottomLeftRadius: 4,
          borderBottomRightRadius: 4,
          justifyContent: 'space-around',
          alignItems: 'center',
          flexDirection: 'row',
          paddingHorizontal: 2,
        }}>
        <View style={{width: 1.5, height: '60%', backgroundColor: color, opacity: 0.7}} />
        <View style={{width: 1.5, height: '60%', backgroundColor: color, opacity: 0.7}} />
      </View>
    </View>
  );
};

export const PlusIcon: React.FC<IconProps> = ({size = 24, color = '#FFFFFF'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 0.55,
          height: 2,
          backgroundColor: color,
          borderRadius: 1,
          position: 'absolute',
        }}
      />
      <View
        style={{
          width: 2,
          height: size * 0.55,
          backgroundColor: color,
          borderRadius: 1,
          position: 'absolute',
        }}
      />
    </View>
  );
};

export const CheckIcon: React.FC<IconProps> = ({size = 14, color = '#FFFFFF'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 0.35,
          height: size * 0.68,
          borderBottomWidth: 2.2,
          borderRightWidth: 2.2,
          borderColor: color,
          transform: [{rotate: '40deg'}, {translateY: -size * 0.05}],
        }}
      />
    </View>
  );
};

export const UserIcon: React.FC<IconProps> = ({size = 20, color = '#6B7280'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <View
        style={{
          width: size * 0.4,
          height: size * 0.4,
          borderRadius: (size * 0.4) / 2,
          borderWidth: 2,
          borderColor: color,
          marginBottom: 1,
        }}
      />
      <View
        style={{
          width: size * 0.72,
          height: size * 0.28,
          borderWidth: 2,
          borderColor: color,
          borderBottomWidth: 0,
          borderTopLeftRadius: size * 0.3,
          borderTopRightRadius: size * 0.3,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
