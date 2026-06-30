/**
 * screens/TaskDetailsScreen.tsx
 *
 * Screen to view and edit a single task.
 * Allows editing title, description, toggling complete, and deleting.
 * Changes are saved immediately.
 */

import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {useThemeStore} from '../store/themeStore';
import {useTaskStore} from '../store/taskStore';
import {getTheme, spacing} from '../theme';
import {MESSAGES} from '../constants';
import Header from '../components/Header';
import Input from '../components/Input';
import Button from '../components/Button';
import Toast from '../components/Toast';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

const TaskDetailsScreen: React.FC<Props> = ({route, navigation}) => {
  const {taskId} = route.params;
  const {mode} = useThemeStore();
  const theme = getTheme(mode);

  // Get store actions
  const {tasks, updateTask, deleteTask, toggleComplete} = useTaskStore();

  // Find the task
  const task = tasks.find((t) => t.id === taskId);

  // Local form state (for editing)
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [titleError, setTitleError] = useState('');

  // Toast
  const [toast, setToast] = useState({
    visible: false,
    message: '',
    type: 'success' as 'success' | 'error',
  });

  // Sync form state when task changes
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
    }
  }, [task?.id]);

  // If task was deleted or not found, go back
  if (!task) {
    return null;
  }

  // Save changes
  const handleSave = () => {
    if (!title.trim()) {
      setTitleError(MESSAGES.TITLE_REQUIRED);
      return;
    }

    updateTask(task.id, title, description);
    setTitleError('');
    setToast({
      visible: true,
      message: MESSAGES.TASK_UPDATED,
      type: 'success',
    });
  };

  // Toggle complete
  const handleToggle = () => {
    toggleComplete(task.id);
    setToast({
      visible: true,
      message: task.completed ? 'Task marked as pending' : MESSAGES.TASK_COMPLETED,
      type: 'success',
    });
  };

  // Delete with confirmation
  const handleDelete = () => {
    Alert.alert(
      MESSAGES.DELETE_CONFIRM_TITLE,
      MESSAGES.DELETE_CONFIRM_MESSAGE,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteTask(task.id);
            navigation.goBack();
          },
        },
      ],
    );
  };

  // Check if changes were made
  const hasChanges =
    title.trim() !== task.title || description.trim() !== task.description;

  return (
    <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />

      <Header
        title="Task Details"
        showBack
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          {/* Title Input */}
          <Input
            label="Title"
            placeholder="Task title"
            value={title}
            onChangeText={(text) => {
              setTitle(text);
              if (text.trim()) {
                setTitleError('');
              }
            }}
            error={titleError}
          />

          {/* Description Input */}
          <Input
            label="Description"
            placeholder="Add details about this task..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={5}
            style={styles.descriptionInput}
          />

          {/* Save Button */}
          {hasChanges && (
            <Button
              title="Save Changes"
              onPress={handleSave}
              style={styles.button}
            />
          )}

          {/* Toggle Complete */}
          <Button
            title={task.completed ? 'Mark as Pending' : 'Mark as Complete'}
            onPress={handleToggle}
            variant="secondary"
            style={styles.button}
          />

          {/* Delete Button */}
          <Button
            title="Delete Task"
            onPress={handleDelete}
            variant="danger"
            style={styles.button}
          />
        </ScrollView>
      </KeyboardAvoidingView>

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
  flex: {
    flex: 1,
  },
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl * 2,
  },
  descriptionInput: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  button: {
    marginTop: spacing.md,
  },
});

export default TaskDetailsScreen;
