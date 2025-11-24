import React from 'react';
import { Pressable, StyleSheet, Text, View, Button } from 'react-native';
import { Todo } from '../types/Todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <Pressable onPress={() => onToggle(todo.id)}>
      {({ pressed }) => (
        <View style={[styles.container, pressed && styles.pressed]}>
          <View style={[styles.statusDot, todo.completed && styles.statusDotDone]} />
          <Text
            style={[
              styles.text,
              todo.completed && styles.textDone,
            ]}
          >
            {todo.text}
          </Text>
          <View style={styles.deleteButton}>
            <Button title="Delete" onPress={() => onDelete(todo.id)} color="#ff5c5c" />
          </View>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#fff',
  },
  pressed: {
    opacity: 0.5,
  },
  statusDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#999',
  },
  statusDotDone: {
    backgroundColor: '#4caf50',
    borderColor: '#4caf50',
  },
  text: {
    fontSize: 16,
    flex: 1,
  },
  textDone: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  deleteButton: {
    justifyContent: 'center',
  }
});