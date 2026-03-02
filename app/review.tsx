import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { theme, globalStyles } from '../constants/theme';
import {
  mockLoggedDefects,
  computeOverallRisk,
} from '../constants/mockData';
import type { LoggedDefect } from '../constants/mockData';
import DefectCard from '../components/DefectCard';
import RiskBadge from '../components/RiskBadge';

export default function ReviewScreen() {
  const router = useRouter();
  const [defects, setDefects] = useState<LoggedDefect[]>(mockLoggedDefects);

  const handleNotesChange = (id: string, text: string) => {
    setDefects((prev) =>
      prev.map((d) => (d.id === id ? { ...d, notes: text } : d))
    );
  };

  const handleDelete = (id: string) => {
    Alert.alert('Remove defect', 'Mark this as a false positive?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => setDefects((prev) => prev.filter((d) => d.id !== id)),
      },
    ]);
  };

  const handleGenerateReport = () => {
    router.push('/report');
  };

  const overallRisk = computeOverallRisk(defects);
  const crackCount = defects.filter((d) => d.type === 'crack').length;
  const moldCount = defects.filter((d) => d.type === 'mold').length;

  return (
    <View style={globalStyles.screen}>
      {/* Summary bar */}
      <View style={styles.summaryBar}>
        <View style={styles.summaryLeft}>
          <Text style={styles.summaryTotal}>{defects.length} Defects</Text>
          <View style={styles.summaryBreakdown}>
            <Text style={[styles.summaryType, { color: theme.crack }]}>
              🟠 {crackCount} Crack{crackCount !== 1 ? 's' : ''}
            </Text>
            <Text style={[styles.summaryType, { color: theme.mold }]}>
              🟢 {moldCount} Mold
            </Text>
          </View>
        </View>
        <View style={styles.summaryRight}>
          <Text style={styles.riskLabel}>Overall Risk</Text>
          <RiskBadge risk={overallRisk} size="md" />
        </View>
      </View>

      {/* Defects list */}
      <FlatList
        data={defects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DefectCard
            defect={item}
            onNotesChange={handleNotesChange}
            onDelete={handleDelete}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="check-circle" size={48} color={theme.success} />
            <Text style={styles.emptyText}>No defects logged</Text>
          </View>
        }
      />

      {/* Generate Report button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={globalStyles.primaryButton}
          onPress={handleGenerateReport}
          activeOpacity={0.8}
        >
          <View style={styles.footerRow}>
            <Feather name="file-text" size={18} color="#fff" />
            <Text style={globalStyles.primaryButtonText}>  Generate Report</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.surface,
    margin: 16,
    padding: 16,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
  },
  summaryLeft: {},
  summaryTotal: {
    color: theme.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  summaryBreakdown: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryType: {
    fontSize: 12,
    fontWeight: '600',
  },
  summaryRight: {
    alignItems: 'flex-end',
  },
  riskLabel: {
    color: theme.muted,
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    color: theme.muted,
    fontSize: 16,
    marginTop: 12,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: theme.border,
    backgroundColor: theme.bg,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
