import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useToneStore } from '../store/useToneStore';

interface SaveModalProps {
  visible: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export function SaveModal({ visible, onClose, onSaved }: SaveModalProps) {
  const [name, setName] = useState('');
  const [memo, setMemo] = useState('');
  const saveSnapshot = useToneStore((s) => s.saveSnapshot);
  const chain = useToneStore((s) => s.chain);

  const handleSave = () => {
    if (!name.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    saveSnapshot(name.trim(), memo.trim());
    setName('');
    setMemo('');
    onSaved();
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <View style={styles.backdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            onPress={onClose}
            activeOpacity={1}
          />
        </View>

        <View style={styles.modal}>
          <Text style={styles.title}>Save Tone Snapshot</Text>
          <Text style={styles.subtitle}>
            {chain.length} node{chain.length !== 1 ? 's' : ''} in chain
          </Text>

          {/* Chain preview */}
          <View style={styles.chainPreview}>
            {chain.map((node, i) => (
              <View key={node.id} style={styles.previewRow}>
                <View
                  style={[styles.previewDot, { backgroundColor: node.color }]}
                />
                <Text style={styles.previewText}>{node.name}</Text>
                {i < chain.length - 1 && (
                  <Text style={styles.previewArrow}> → </Text>
                )}
              </View>
            ))}
          </View>

          <TextInput
            style={styles.input}
            placeholder="Tone name (e.g. 'Blues Setup')"
            placeholderTextColor="#555"
            value={name}
            onChangeText={setName}
            autoFocus
          />

          <TextInput
            style={[styles.input, styles.memoInput]}
            placeholder="Notes (optional)"
            placeholderTextColor="#555"
            value={memo}
            onChangeText={setMemo}
            multiline
            numberOfLines={3}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.saveBtn,
                !name.trim() && styles.saveBtnDisabled,
              ]}
              onPress={handleSave}
              disabled={!name.trim()}
            >
              <Text style={styles.saveBtnText}>Save v{chain.length > 0 ? '1' : '0'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  modal: {
    width: '85%',
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#333',
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: '#666',
    fontSize: 13,
    marginBottom: 16,
  },
  chainPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#111',
    borderRadius: 8,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  previewDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  previewText: {
    color: '#999',
    fontSize: 11,
    fontWeight: '600',
  },
  previewArrow: {
    color: '#444',
    fontSize: 11,
  },
  input: {
    backgroundColor: '#111',
    borderRadius: 10,
    padding: 14,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 12,
  },
  memoInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#222',
    alignItems: 'center',
  },
  cancelBtnText: {
    color: '#888',
    fontSize: 16,
    fontWeight: '600',
  },
  saveBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#FF6B35',
    alignItems: 'center',
  },
  saveBtnDisabled: {
    opacity: 0.4,
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
