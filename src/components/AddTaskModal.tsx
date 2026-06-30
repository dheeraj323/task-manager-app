/**
 * components/AddTaskModal.tsx
 *
 * Bottom-sheet style modal for adding a new task.
 * Includes title (required) and description (optional) fields.
 */

import React, {useState} from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useThemeStore} from '../store/themeStore';
import {getTheme, borderRadius, spacing} from '../theme';
import {MESSAGES} from '../constants';
import Input from './Input';
import Button from './Button';

interface AddTaskModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string) => void;
}

const AddTaskModal: React.FC<AddTaskModalProps> = ({
  visible,
  onClose,
  onAdd,
}) => {
  const {mode} = useThemeStore();
  const theme = getTheme(mode);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [titleError, setTitleError] = useState('');

  // Handle adding the task
  const handleAdd = () => {
    // Validate title
    if (!title.trim()) {
      setTitleError(MESSAGES.TITLE_REQUIRED);
      return;
    }

    onAdd(title, description);

    // Reset form
    setTitle('');
    setDescription('');
    setTitleError('');
  };

  // Handle closing
  const handleClose = () => {
    setTitle('');
    setDescription('');
    setTitleError('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}>
      <TouchableWithoutFeedback onPress={handleClose}>
        <View
          style={[
            styles.overlay,
            {backgroundColor: theme.colors.modalOverlay},
          ]}>
          <TouchableWithoutFeedback>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
              <View
                style={[
                  styles.modal,
                  {backgroundColor: theme.colors.background},
                ]}>
                {/* Handle Bar */}
                <View
                  style={[
                    styles.handle,
                    {backgroundColor: theme.colors.border},
                  ]}
                />

                {/* Title */}
                <Text style={[styles.modalTitle, {color: theme.colors.text}]}>
                  New Task
                </Text>

                {/* Title Input */}
                <Input
                  label="Title"
                  placeholder="What needs to be done?"
                  value={title}
                  onChangeText={(text) => {
                    setTitle(text);
                    if (text.trim()) {
                      setTitleError('');
                    }
                  }}
                  error={titleError}
                  autoFocus
                />

                {/* Description Input */}
                <Input
                  label="Description (optional)"
                  placeholder="Add some details..."
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={3}
                  style={styles.descriptionInput}
                />

                {/* Action Buttons */}
                <View style={styles.actions}>
                  <TouchableOpacity
                    onPress={handleClose}
                    style={styles.cancelButton}>
                    <Text
                      style={[
                        styles.cancelText,
                        {color: theme.colors.textSecondary},
                      ]}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                  <View style={styles.addButtonContainer}>
                    <Button title="Add Task" onPress={handleAdd} />
                  </View>
                </View>
              </View>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modal: {
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    padding: spacing.xxl,
    paddingTop: spacing.lg,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.xl,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.xxl,
  },
  descriptionInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  cancelButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '500',
  },
  addButtonContainer: {
    flex: 1,
    marginLeft: spacing.md,
  },
});

export default AddTaskModal;
