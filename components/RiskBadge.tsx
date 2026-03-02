import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../constants/theme';
import type { RiskLevel } from '../constants/mockData';

interface RiskBadgeProps {
  risk: RiskLevel;
  size?: 'sm' | 'md';
}

const colorMap: Record<RiskLevel, string> = {
  High: theme.danger,
  Medium: theme.warning,
  Low: theme.success,
};

export default function RiskBadge({ risk, size = 'sm' }: RiskBadgeProps) {
  const bg = colorMap[risk];
  const isSmall = size === 'sm';

  return (
    <View style={[styles.badge, { backgroundColor: bg }, isSmall && styles.small]}>
      <Text style={[styles.text, isSmall && styles.smallText]}>{risk}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  small: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  text: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  smallText: {
    fontSize: 10,
  },
});
