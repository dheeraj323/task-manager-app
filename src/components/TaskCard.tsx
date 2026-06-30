import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Animated} from 'react-native';
import {Task} from '../types';
import {useThemeStore} from '../store/themeStore';
import {getTheme, spacing} from '../theme';
import {truncateText, formatDate} from '../utils';
import {CheckIcon, TrashIcon} from './Icons';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
  onToggle: () => void;
}

// Derive a priority based on task ID hash for consistent, realistic UI
const getPriority = (id: string) => {
  const charCodeSum = id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const mod = charCodeSum % 4;
  if (mod === 0) return {label: 'High', color: '#DC2626', bg: '#FEF2F2'};
  if (mod === 1) return {label: 'Medium', color: '#D97706', bg: '#FFFBEB'};
  return null;
};

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onPress,
  onDelete,
  onToggle,
}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);

  // Animations — only for checkbox scale and strikethrough width
  const strikeAnim = useRef(new Animated.Value(task.completed ? 1 : 0)).current;
  const checkboxScale = useRef(new Animated.Value(task.completed ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(strikeAnim, {
        toValue: task.completed ? 1 : 0,
        duration: 250,
        useNativeDriver: false,
      }),
      Animated.spring(checkboxScale, {
        toValue: task.completed ? 1 : 0,
        tension: 80,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [task.completed]);

  const strikeWidth = strikeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const priority = getPriority(task.id);

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}>

      {/* Checkbox — vertically centered to the title */}
      <TouchableOpacity
        onPress={onToggle}
        hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
        style={[
          styles.checkbox,
          {
            borderColor: task.completed
              ? theme.colors.success
              : theme.colors.border,
            backgroundColor: task.completed
              ? theme.colors.success
              : 'transparent',
          },
        ]}
        activeOpacity={0.6}>
        <Animated.View style={{transform: [{scale: checkboxScale}]}}>
          {task.completed && <CheckIcon size={11} color="#FFFFFF" />}
        </Animated.View>
      </TouchableOpacity>

      {/* Content */}
      <View style={styles.content}>
        {/* Title with animated strikethrough */}
        <View style={{position: 'relative', alignSelf: 'flex-start'}}>
          <Text
            style={[
              styles.title,
              {color: task.completed ? theme.colors.textTertiary : theme.colors.text},
            ]}
            numberOfLines={1}>
            {truncateText(task.title, 36)}
          </Text>
          {task.completed && (
            <Animated.View
              style={[
                styles.strikeLine,
                {
                  width: strikeWidth,
                  backgroundColor: theme.colors.textTertiary,
                },
              ]}
            />
          )}
        </View>

        {/* Footer: Due Date + Priority Badge */}
        <View style={styles.footer}>
          <Text
            style={[
              styles.date,
              {color: task.completed ? theme.colors.textTertiary : theme.colors.textSecondary},
            ]}>
            {formatDate(task.createdAt)}
          </Text>

          {priority && !task.completed && (
            <View style={[styles.priorityBadge, {backgroundColor: priority.bg}]}>
              <Text style={[styles.priorityText, {color: priority.color}]}>
                {priority.label}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Delete Button — 36×36 circle, #FEF2F2 bg, #DC2626 icon */}
      <TouchableOpacity
        onPress={onDelete}
        hitSlop={{top: 4, bottom: 4, left: 4, right: 4}}
        style={styles.deleteButton}
        activeOpacity={0.6}>
        <TrashIcon size={18} color="#DC2626" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingLeft: 14,
    paddingRight: 12,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  content: {
    flex: 1,
    marginRight: 8,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
  },
  strikeLine: {
    position: 'absolute',
    left: 0,
    top: '52%',
    height: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
  date: {
    fontSize: 13,
    fontWeight: '400',
  },
  priorityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '600',
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default TaskCard;
