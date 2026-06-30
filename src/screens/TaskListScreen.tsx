/**
 * screens/TaskListScreen.tsx
 *
 * Main screen showing all tasks in a beautiful list.
 * Features: search, filter, pull-to-refresh, FAB, add modal, delete confirm.
 */

import React, {useState, useEffect, useCallback, useRef} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Text,
  RefreshControl,
  StatusBar,
  Animated,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {useThemeStore} from '../store/themeStore';
import {useAuthStore} from '../store/authStore';
import {useTaskStore} from '../store/taskStore';
import {getTheme, spacing, borderRadius} from '../theme';
import {MESSAGES, APP_NAME} from '../constants';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import FilterTabs from '../components/FilterTabs';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import AddTaskModal from '../components/AddTaskModal';
import Button from '../components/Button';
import Toast from '../components/Toast';
import {PlusIcon} from '../components/Icons';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskList'>;

const TaskListScreen: React.FC<Props> = ({navigation}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);

  // Auth store
  const {user} = useAuthStore();

  // Task store
  const {
    tasks,
    isLoading,
    error,
    searchQuery,
    filter,
    fetchTasks,
    addTask,
    deleteTask,
    toggleComplete,
    setSearchQuery,
    setFilter,
    getFilteredTasks,
  } = useTaskStore();

  // Local state
  const [showAddModal, setShowAddModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    message: '',
    type: 'success' as 'success' | 'error' | 'info',
  });

  // FAB Scale Animation
  const fabScale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(fabScale, {
      toValue: 0.92,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(fabScale, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Get filtered tasks
  const filteredTasks = getFilteredTasks();

  // Task counts for filter tabs
  const counts = {
    all: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  };

  // Pull to refresh
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTasks();
    setRefreshing(false);
  }, []);

  // Show toast helper
  const showToast = (
    message: string,
    type: 'success' | 'error' | 'info' = 'success',
  ) => {
    setToast({visible: true, message, type});
  };

  // Add task handler
  const handleAddTask = (title: string, description: string) => {
    addTask(title, description);
    setShowAddModal(false);
    showToast(MESSAGES.TASK_ADDED);
  };

  // Delete task with confirmation
  const handleDelete = (taskId: string) => {
    Alert.alert(
      MESSAGES.DELETE_CONFIRM_TITLE,
      MESSAGES.DELETE_CONFIRM_MESSAGE,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteTask(taskId);
            showToast(MESSAGES.TASK_DELETED, 'info');
          },
        },
      ],
    );
  };

  // Toggle complete handler
  const handleToggle = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    toggleComplete(taskId);
    if (task && !task.completed) {
      showToast(MESSAGES.TASK_COMPLETED);
    }
  };



  // Determine empty state
  const isSearching = searchQuery.trim().length > 0 || filter !== 'all';
  const isEmpty = filteredTasks.length === 0 && !isLoading;

  // Show loading on first load
  if (isLoading && tasks.length === 0) {
    return (
      <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
        <Loading message="Loading your tasks..." />
      </View>
    );
  }

  // Show error with retry
  if (error && tasks.length === 0) {
    return (
      <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={[styles.errorText, {color: theme.colors.text}]}>
            {error}
          </Text>
          <Button
            title="Retry"
            onPress={fetchTasks}
            icon="🔄"
            fullWidth={false}
            style={styles.retryButton}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />

      {/* Header */}
      <Header
        title={APP_NAME}
        subtitle={`Hi, ${user?.name || 'there'} 👋`}
      />

      {/* Search Bar */}
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      {/* Filter Tabs */}
      <FilterTabs
        activeFilter={filter}
        onFilterChange={setFilter}
        counts={counts}
      />

      {/* Task List */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <TaskCard
            task={item}
            onPress={() =>
              navigation.navigate('TaskDetails', {taskId: item.id})
            }
            onDelete={() => handleDelete(item.id)}
            onToggle={() => handleToggle(item.id)}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          isEmpty && styles.emptyList,
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        ListEmptyComponent={
          isEmpty ? (
            <EmptyState
              icon={isSearching ? '🔍' : '📋'}
              title={isSearching ? MESSAGES.NO_RESULTS : MESSAGES.NO_TASKS}
              message={
                isSearching
                  ? MESSAGES.NO_RESULTS_MESSAGE
                  : MESSAGES.NO_TASKS_MESSAGE
              }
            />
          ) : null
        }
      />

      {/* Material 3 Animated Floating Action Button */}
      <Animated.View
        style={[
          styles.fabContainer,
          {
            transform: [{scale: fabScale}],
          },
        ]}>
        <TouchableOpacity
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => setShowAddModal(true)}
          style={[styles.fab, {backgroundColor: theme.colors.primary}]}
          activeOpacity={1}>
          <PlusIcon size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>

      {/* Add Task Modal */}
      <AddTaskModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddTask}
      />

      {/* Toast */}
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
        onDismiss={() => setToast({...toast, visible: false})}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 100,
  },
  emptyList: {
    flexGrow: 1,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: spacing.lg,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  retryButton: {
    paddingHorizontal: spacing.xxxl,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    zIndex: 99,
  },
  fab: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#6366F1',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
});

export default TaskListScreen;
