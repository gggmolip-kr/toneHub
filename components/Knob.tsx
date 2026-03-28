import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface KnobProps {
  name: string;
  value: number;
  color: string;
  size?: number;
}

export function Knob({ name, value, color, size = 28 }: KnobProps) {
  // Rotation from -135 to 135 degrees based on value (0-100)
  const rotation = -135 + (value / 100) * 270;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.knobOuter,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: color + '80',
          },
        ]}
      >
        <View
          style={[
            styles.knobInner,
            {
              width: size - 6,
              height: size - 6,
              borderRadius: (size - 6) / 2,
              backgroundColor: '#1a1a1a',
            },
          ]}
        >
          <View
            style={[
              styles.indicator,
              {
                backgroundColor: color,
                transform: [{ rotate: `${rotation}deg` }, { translateY: -(size / 2 - 7) }],
              },
            ]}
          />
          <View style={[styles.dot, { backgroundColor: color }]} />
        </View>
      </View>
      <Text style={styles.label} numberOfLines={1}>
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: 4,
  },
  knobOuter: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a0a0a',
  },
  knobInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicator: {
    position: 'absolute',
    width: 2,
    height: 8,
    borderRadius: 1,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
  },
  label: {
    color: '#888',
    fontSize: 8,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
});
