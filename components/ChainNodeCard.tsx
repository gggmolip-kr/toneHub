import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Knob } from './Knob';
import { ChainNode, NodeType } from '../types';

const NODE_ICONS: Record<NodeType, string> = {
  guitar: '🎸',
  pedal: '⬡',
  amp: '🔊',
  cab: '📦',
};

const NODE_WIDTH = 100;
const NODE_HEIGHT = 130;

interface ChainNodeCardProps {
  node: ChainNode;
  index: number;
  onDelete: (id: string) => void;
  isActive?: boolean;
}

export function ChainNodeCard({
  node,
  index,
  onDelete,
  isActive = false,
}: ChainNodeCardProps) {
  const isPedalType = node.type === 'pedal';

  return (
    <View style={styles.wrapper}>
      {/* Jack input indicator */}
      <View style={[styles.jack, styles.jackLeft]}>
        <View style={[styles.jackInner, { backgroundColor: node.color + '60' }]} />
      </View>

      <View
        style={[
          styles.container,
          {
            borderColor: isActive ? node.color : node.color + '40',
            shadowColor: node.color,
          },
          node.type === 'amp' && styles.ampContainer,
          node.type === 'cab' && styles.cabContainer,
          node.type === 'guitar' && styles.guitarContainer,
        ]}
      >
        {/* Top label strip */}
        <View style={[styles.labelStrip, { backgroundColor: node.color + '20' }]}>
          <Text style={[styles.typeLabel, { color: node.color }]}>
            {node.type.toUpperCase()}
          </Text>
        </View>

        {/* Node icon */}
        <Text style={styles.icon}>
          {NODE_ICONS[node.type]}
        </Text>

        {/* Node name */}
        <Text style={[styles.name, { color: node.color }]} numberOfLines={2}>
          {node.name}
        </Text>

        {/* Knobs */}
        {node.knobs.length > 0 && (
          <View style={styles.knobRow}>
            {node.knobs.slice(0, 3).map((knob, i) => (
              <Knob
                key={i}
                name={knob.name}
                value={knob.value}
                color={node.color}
                size={24}
              />
            ))}
          </View>
        )}

        {/* LED indicator for pedals */}
        {isPedalType && (
          <View style={styles.ledContainer}>
            <View style={[styles.led, { backgroundColor: node.color, shadowColor: node.color }]} />
          </View>
        )}

        {/* Delete button */}
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => onDelete(node.id)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.deleteBtnText}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Jack output indicator */}
      <View style={[styles.jack, styles.jackRight]}>
        <View style={[styles.jackInner, { backgroundColor: node.color + '60' }]} />
      </View>
    </View>
  );
}

export { NODE_WIDTH, NODE_HEIGHT };

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    width: NODE_WIDTH,
    minHeight: NODE_HEIGHT,
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    borderWidth: 1.5,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  ampContainer: {
    width: NODE_WIDTH + 10,
    minHeight: NODE_HEIGHT + 15,
    borderRadius: 8,
    backgroundColor: '#1c1810',
  },
  cabContainer: {
    width: NODE_WIDTH + 5,
    minHeight: NODE_HEIGHT - 10,
    borderRadius: 6,
    backgroundColor: '#181410',
  },
  guitarContainer: {
    width: NODE_WIDTH + 5,
    minHeight: NODE_HEIGHT,
    backgroundColor: '#181818',
    borderRadius: 12,
  },
  labelStrip: {
    width: '100%',
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  typeLabel: {
    fontSize: 8,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 1.5,
  },
  icon: {
    fontSize: 22,
    marginVertical: 2,
  },
  name: {
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 2,
  },
  knobRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 4,
    gap: 2,
  },
  ledContainer: {
    marginTop: 4,
    marginBottom: 2,
  },
  led: {
    width: 6,
    height: 6,
    borderRadius: 3,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  deleteBtn: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#555',
  },
  deleteBtnText: {
    color: '#aaa',
    fontSize: 10,
    fontWeight: '700',
  },
  jack: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#222',
    borderWidth: 1,
    borderColor: '#444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jackLeft: {
    marginRight: -2,
  },
  jackRight: {
    marginLeft: -2,
  },
  jackInner: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});
