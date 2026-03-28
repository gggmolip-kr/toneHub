import React, { useCallback, useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Dimensions,
  Text,
} from 'react-native';
import {
  GestureHandlerRootView,
  GestureDetector,
  Gesture,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { ChainNodeCard, NODE_WIDTH } from './ChainNodeCard';
import { CableConnection } from './CableConnection';
import { ChainNode } from '../types';
import { useToneStore } from '../store/useToneStore';

const SCREEN_WIDTH = Dimensions.get('window').width;
const NODE_GAP = 30; // cable width
const ITEM_WIDTH = NODE_WIDTH + 20 + NODE_GAP; // node + jacks + cable

interface DraggableNodeProps {
  node: ChainNode;
  index: number;
  totalCount: number;
  onDragStart: (index: number) => void;
  onDragEnd: (fromIndex: number, toIndex: number) => void;
  onDelete: (id: string) => void;
}

function DraggableNode({
  node,
  index,
  totalCount,
  onDragStart,
  onDragEnd,
  onDelete,
}: DraggableNodeProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const zIndex = useSharedValue(0);
  const startIndex = useRef(index);

  const hapticFeedback = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, []);

  const gesture = Gesture.Pan()
    .onStart(() => {
      scale.value = withSpring(1.1);
      zIndex.value = 100;
      startIndex.current = index;
      runOnJS(hapticFeedback)();
      runOnJS(onDragStart)(index);
    })
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY * 0.3; // Constrain vertical movement
    })
    .onEnd((e) => {
      const displacement = e.translationX;
      const positions = Math.round(displacement / ITEM_WIDTH);
      const newIndex = Math.max(0, Math.min(totalCount - 1, index + positions));

      if (newIndex !== index) {
        runOnJS(onDragEnd)(index, newIndex);
      }

      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
      scale.value = withSpring(1);
      zIndex.value = 0;
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    zIndex: zIndex.value,
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.nodeWrapper, animatedStyle]}>
        <ChainNodeCard
          node={node}
          index={index}
          onDelete={onDelete}
        />
      </Animated.View>
    </GestureDetector>
  );
}

export function SignalChain() {
  const chain = useToneStore((s) => s.chain);
  const removeNode = useToneStore((s) => s.removeNode);
  const reorderChain = useToneStore((s) => s.reorderChain);

  const handleDragStart = useCallback((index: number) => {}, []);

  const handleDragEnd = useCallback(
    (fromIndex: number, toIndex: number) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      reorderChain(fromIndex, toIndex);
    },
    [reorderChain]
  );

  const handleDelete = useCallback(
    (id: string) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      removeNode(id);
    },
    [removeNode]
  );

  if (chain.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🎸</Text>
        <Text style={styles.emptyTitle}>Empty Signal Chain</Text>
        <Text style={styles.emptySubtitle}>
          Add a guitar, pedals, amp, and cab{'\n'}to build your tone
        </Text>
        <View style={styles.emptyChainHint}>
          <View style={[styles.hintNode, { borderColor: '#FFCA28' }]}>
            <Text style={styles.hintText}>Guitar</Text>
          </View>
          <Text style={styles.hintArrow}>→</Text>
          <View style={[styles.hintNode, { borderColor: '#4CAF50' }]}>
            <Text style={styles.hintText}>Pedals</Text>
          </View>
          <Text style={styles.hintArrow}>→</Text>
          <View style={[styles.hintNode, { borderColor: '#8D6E63' }]}>
            <Text style={styles.hintText}>Amp</Text>
          </View>
          <Text style={styles.hintArrow}>→</Text>
          <View style={[styles.hintNode, { borderColor: '#5D4037' }]}>
            <Text style={styles.hintText}>Cab</Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.scrollView}
    >
      {/* Signal flow indicator */}
      <View style={styles.signalFlowLabel}>
        <Text style={styles.signalFlowText}>SIGNAL IN →</Text>
      </View>

      {chain.map((node, index) => (
        <View key={node.id} style={styles.chainItem}>
          <DraggableNode
            node={node}
            index={index}
            totalCount={chain.length}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDelete={handleDelete}
          />
          {index < chain.length - 1 && (
            <CableConnection
              fromColor={node.color}
              toColor={chain[index + 1].color}
              width={NODE_GAP}
            />
          )}
        </View>
      ))}

      {/* Signal out indicator */}
      <View style={styles.signalFlowLabel}>
        <Text style={styles.signalFlowText}>→ OUT 🔈</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: 'center',
    minWidth: SCREEN_WIDTH,
  },
  chainItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nodeWrapper: {
    // Needed for gesture handling
  },
  signalFlowLabel: {
    paddingHorizontal: 8,
  },
  signalFlowText: {
    color: '#444',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    color: '#666',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#444',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  emptyChainHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hintNode: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#1a1a1a',
  },
  hintText: {
    color: '#666',
    fontSize: 11,
    fontWeight: '600',
  },
  hintArrow: {
    color: '#333',
    fontSize: 14,
  },
});
