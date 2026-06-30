import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions} from 'react-native';
import {FilterType} from '../types';
import {useThemeStore} from '../store/themeStore';
import {getTheme, borderRadius, spacing} from '../theme';

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {all: number; completed: number; pending: number};
}

const TABS: {key: FilterType; label: string}[] = [
  {key: 'all', label: 'All'},
  {key: 'completed', label: 'Done'},
  {key: 'pending', label: 'Pending'},
];

const FilterTabs: React.FC<FilterTabsProps> = ({
  activeFilter,
  onFilterChange,
  counts,
}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);

  const activeIndex = TABS.findIndex((t) => t.key === activeFilter);
  const animation = useRef(new Animated.Value(activeIndex)).current;

  useEffect(() => {
    Animated.spring(animation, {
      toValue: activeIndex,
      useNativeDriver: true,
      tension: 60,
      friction: 9,
    }).start();
  }, [activeIndex]);

  // Calculate sliding width based on screen size
  const screenWidth = Dimensions.get('window').width;
  const containerWidth = screenWidth - spacing.xl * 2 - 6; // margins + container padding
  const tabWidth = containerWidth / 3;

  const translateX = animation.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [0, tabWidth, tabWidth * 2],
  });

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.surface}]}>
      {/* Sliding Active Indicator */}
      <Animated.View
        style={[
          styles.indicator,
          {
            width: tabWidth,
            transform: [{translateX}],
            backgroundColor: theme.colors.primary,
            ...theme.shadows.small,
          },
        ]}
      />

      {TABS.map((tab) => {
        const isActive = activeFilter === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => onFilterChange(tab.key)}
            activeOpacity={0.9}
            style={styles.tab}>
            <Text
              style={[
                styles.tabText,
                {color: isActive ? '#FFFFFF' : theme.colors.textSecondary},
              ]}>
              {tab.label}
            </Text>
            <View
              style={[
                styles.countBadge,
                {
                  backgroundColor: isActive
                    ? 'rgba(255,255,255,0.2)'
                    : theme.colors.border,
                },
              ]}>
              <Text
                style={[
                  styles.countText,
                  {color: isActive ? '#FFFFFF' : theme.colors.textTertiary},
                ]}>
                {counts[tab.key]}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: spacing.xl,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    borderRadius: 12,
    padding: 3,
    position: 'relative',
  },
  indicator: {
    position: 'absolute',
    top: 3,
    bottom: 3,
    borderRadius: 9,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    zIndex: 2,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
  },
  countBadge: {
    marginLeft: 5,
    paddingHorizontal: 5,
    paddingVertical: 0.5,
    borderRadius: 6,
    minWidth: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontSize: 10,
    fontWeight: '700',
  },
});

export default FilterTabs;
