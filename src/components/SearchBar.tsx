/**
 * components/SearchBar.tsx
 *
 * Search input for filtering tasks by title or description.
 * Includes a clear button when there's text.
 */

import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {useThemeStore} from '../store/themeStore';
import {getTheme, borderRadius, spacing} from '../theme';
import {SearchIcon} from './Icons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({value, onChangeText}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.inputBackground,
          borderColor: theme.colors.border,
        },
      ]}>
      <View style={styles.searchIconContainer}>
        <SearchIcon size={18} color={theme.colors.textSecondary} />
      </View>
      <TextInput
        style={[styles.input, {color: theme.colors.text}]}
        placeholder="Search your tasks..."
        placeholderTextColor={theme.colors.textTertiary}
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          activeOpacity={0.6}>
          <Text style={[styles.clearIcon, {color: theme.colors.textTertiary}]}>
            ✕
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.md,
    minHeight: 40,
  },
  searchIconContainer: {
    marginRight: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '400',
    paddingVertical: 8,
  },
  clearIcon: {
    fontSize: 14,
    fontWeight: '600',
    padding: spacing.xs,
  },
});

export default SearchBar;
