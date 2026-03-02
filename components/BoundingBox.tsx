import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { theme } from '../constants/theme';
import type { Detection } from '../constants/mockData';

interface BoundingBoxProps {
  detection: Detection;
}

export default function BoundingBox({ detection }: BoundingBoxProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const color = detection.type === 'crack' ? theme.crack : theme.mold;
  const icon = detection.type === 'crack' ? '🟠' : '🟢';
  const confidencePct = Math.round(detection.confidence * 100);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.box,
        {
          top: detection.box.top,
          left: detection.box.left,
          width: detection.box.width,
          height: detection.box.height,
          borderColor: color,
          opacity: pulseAnim,
        },
      ]}
    >
      <View style={[styles.label, { backgroundColor: color }]}>
        <Text style={styles.labelText}>
          {icon} {detection.type.toUpperCase()} — {detection.severity} — {confidencePct}%
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    borderWidth: 2,
    borderRadius: 4,
    zIndex: 10,
  },
  label: {
    position: 'absolute',
    top: -22,
    left: -2,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  labelText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
