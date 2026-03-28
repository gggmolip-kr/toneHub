import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SignalChain } from '../components/SignalChain';
import { PedalPicker } from '../components/PedalPicker';
import { SaveModal } from '../components/SaveModal';
import { useToneStore } from '../store/useToneStore';

interface BuilderScreenProps {
  onBack: () => void;
  onGoToHistory: () => void;
}

export function BuilderScreen({ onBack, onGoToHistory }: BuilderScreenProps) {
  const [pickerVisible, setPickerVisible] = useState(false);
  const [saveVisible, setSaveVisible] = useState(false);
  const chain = useToneStore((s) => s.chain);
  const clearChain = useToneStore((s) => s.clearChain);

  const handleClear = () => {
    if (chain.length === 0) return;
    Alert.alert(
      'Clear Chain',
      'Remove all nodes from the signal chain?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: clearChain,
        },
      ]
    );
  };

  const handleSaved = () => {
    setSaveVisible(false);
    Alert.alert('Saved!', 'Your tone snapshot has been saved.', [
      { text: 'OK' },
    ]);
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.headerBtn}>
            <Text style={styles.headerBtnText}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>SIGNAL CHAIN</Text>
            <Text style={styles.headerSubtitle}>
              {chain.length} node{chain.length !== 1 ? 's' : ''}
            </Text>
          </View>
          <TouchableOpacity onPress={handleClear} style={styles.headerBtn}>
            <Text style={[styles.headerBtnText, { color: '#FF4444' }]}>
              Clear
            </Text>
          </TouchableOpacity>
        </View>

        {/* Signal chain canvas */}
        <View style={styles.canvasContainer}>
          <View style={styles.canvasBackground}>
            {/* Grid pattern effect */}
            <View style={styles.gridOverlay} />
            <SignalChain />
          </View>
        </View>

        {/* Bottom toolbar */}
        <View style={styles.toolbar}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setPickerVisible(true)}
          >
            <Text style={styles.addButtonIcon}>＋</Text>
            <Text style={styles.addButtonText}>Add Node</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.saveButton,
              chain.length === 0 && styles.buttonDisabled,
            ]}
            onPress={() => setSaveVisible(true)}
            disabled={chain.length === 0}
          >
            <Text style={styles.saveButtonIcon}>💾</Text>
            <Text style={styles.saveButtonText}>Save Tone</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.historyButton}
            onPress={onGoToHistory}
          >
            <Text style={styles.historyButtonIcon}>📋</Text>
            <Text style={styles.historyButtonText}>History</Text>
          </TouchableOpacity>
        </View>

        {/* Modals */}
        <PedalPicker
          visible={pickerVisible}
          onClose={() => setPickerVisible(false)}
        />
        <SaveModal
          visible={saveVisible}
          onClose={() => setSaveVisible(false)}
          onSaved={handleSaved}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  headerBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  headerBtnText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerSubtitle: {
    color: '#555',
    fontSize: 11,
    marginTop: 2,
  },
  canvasContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  canvasBackground: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    margin: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1a1a1a',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.03,
    backgroundColor: '#fff',
  },
  toolbar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: '#222',
  },
  addButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 6,
  },
  addButtonIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  saveButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#333',
    gap: 6,
  },
  saveButtonIcon: {
    fontSize: 16,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#333',
    gap: 4,
  },
  historyButtonIcon: {
    fontSize: 16,
  },
  historyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
});
