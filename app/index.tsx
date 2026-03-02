import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { theme, globalStyles } from '../constants/theme';
import { mockInspections } from '../constants/mockData';
import type { Inspection } from '../constants/mockData';
import RiskBadge from '../components/RiskBadge';

export default function HomeScreen() {
  const router = useRouter();

  const renderInspection = ({ item }: { item: Inspection }) => (
    <TouchableOpacity
      style={styles.inspectionCard}
      onPress={() => router.push('/report')}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.address}>{item.address}</Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
        <RiskBadge risk={item.risk} />
      </View>
      <View style={styles.cardFooter}>
        <View style={styles.defectCount}>
          <Feather name="alert-triangle" size={14} color={theme.muted} />
          <Text style={styles.defectText}>
            {item.defects} defect{item.defects !== 1 ? 's' : ''} found
          </Text>
        </View>
        <Feather name="chevron-right" size={16} color={theme.muted} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={globalStyles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={theme.bg} />
      <View style={styles.hero}>
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Feather name="shield" size={28} color={theme.accent} />
          </View>
          <View>
            <Text style={styles.appName}>DefectScan</Text>
            <Text style={styles.subtitle}>AR Wall Inspection</Text>
          </View>
        </View>

        <TouchableOpacity
          style={globalStyles.primaryButton}
          onPress={() => router.push('/scan')}
          activeOpacity={0.8}
        >
          <View style={styles.ctaRow}>
            <Feather name="plus-circle" size={20} color="#fff" />
            <Text style={globalStyles.primaryButtonText}>  Start New Inspection</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.listSection}>
        <Text style={globalStyles.sectionTitle}>Recent Inspections</Text>
        <FlatList
          data={mockInspections}
          keyExtractor={(item) => item.id}
          renderItem={renderInspection}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: theme.border,
  },
  appName: {
    ...theme.font.title,
    letterSpacing: 1,
  },
  subtitle: {
    color: theme.muted,
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  inspectionCard: {
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 14,
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  address: {
    color: theme.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  date: {
    ...theme.font.mono,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: theme.border,
    paddingTop: 8,
  },
  defectCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  defectText: {
    color: theme.muted,
    fontSize: 12,
    fontWeight: '500',
  },
});
