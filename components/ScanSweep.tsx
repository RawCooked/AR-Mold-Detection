import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet } from 'react-native';
import { theme } from '../constants/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function ScanSweep() {
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const sweep = Animated.loop(
      Animated.timing(translateY, {
        toValue: SCREEN_HEIGHT,
        duration: 2000,
        useNativeDriver: true,
      })
    );
    sweep.start();
    return () => sweep.stop();
  }, [translateY]);

  return (
    <Animated.View
      style={[styles.line, { transform: [{ translateY }] }]}
      pointerEvents="none"
    />
  );
}

const styles = StyleSheet.create({
  line: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: theme.accent,
    opacity: 0.7,
    zIndex: 20,
    shadowColor: theme.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 5,
  },
});
