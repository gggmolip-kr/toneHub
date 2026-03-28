import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

interface CableConnectionProps {
  fromColor: string;
  toColor: string;
  width?: number;
}

export function CableConnection({
  fromColor,
  toColor,
  width = 30,
}: CableConnectionProps) {
  const height = 40;
  // Slight droop to simulate a real cable
  const path = `M 0 ${height / 2} Q ${width / 2} ${height * 0.8} ${width} ${height / 2}`;

  return (
    <View style={[styles.container, { width }]}>
      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="cableGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={fromColor} stopOpacity="0.7" />
            <Stop offset="1" stopColor={toColor} stopOpacity="0.7" />
          </LinearGradient>
        </Defs>
        {/* Cable shadow */}
        <Path
          d={path}
          stroke="#000"
          strokeWidth={4.5}
          fill="none"
          strokeLinecap="round"
          opacity={0.3}
        />
        {/* Main cable */}
        <Path
          d={path}
          stroke="url(#cableGrad)"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        {/* Cable highlight */}
        <Path
          d={`M 0 ${height / 2 - 1} Q ${width / 2} ${height * 0.8 - 1} ${width} ${height / 2 - 1}`}
          stroke="#fff"
          strokeWidth={0.5}
          fill="none"
          strokeLinecap="round"
          opacity={0.15}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
