import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { theme, globalStyles } from '../constants/theme';
import {
  mockLoggedDefects,
  computeOverallRisk,
  getRecommendations,
} from '../constants/mockData';
import type { LoggedDefect, Severity } from '../constants/mockData';
import RiskBadge from '../components/RiskBadge';

const severityRowColor: Record<Severity, string> = {
  Critical: 'rgba(255,59,59,0.15)',
  Moderate: 'rgba(240,192,64,0.15)',
  Minor: 'rgba(45,220,143,0.10)',
};

const severityTextColor: Record<Severity, string> = {
  Critical: theme.danger,
  Moderate: theme.warning,
  Minor: theme.success,
};

export default function ReportScreen() {
  const defects = mockLoggedDefects;
  const risk = computeOverallRisk(defects);
  const recommendations = getRecommendations(defects);
  const crackCount = defects.filter((d) => d.type === 'crack').length;
  const moldCount = defects.filter((d) => d.type === 'mold').length;
  const today = new Date().toISOString().split('T')[0];

  const handleExportPDF = () =>
    Alert.alert('PDF Export', 'PDF would be generated and shared here.');
  const handleExportExcel = () =>
    Alert.alert('Excel Export', 'Excel file would be downloaded here.');
  const handleShare = () =>
    Alert.alert('Share Report', 'Report sharing would be triggered here.');

  return (
    <ScrollView
      style={globalStyles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ─────────────────────────────── */}
      <View style={styles.header}>
        <Text style={styles.reportTitle}>Inspection Report</Text>
        <View style={styles.headerMeta}>
          <View style={{ flex: 1 }}>
            <Text style={styles.metaLabel}>Property</Text>
            <Text style={styles.metaValue}>12 Rue de la Paix, Paris</Text>
            <Text style={styles.metaLabel}>Inspector</Text>
            <Text style={styles.metaValue}>J. Martin</Text>
            <Text style={styles.metaLabel}>Date</Text>
            <Text style={styles.metaValue}>{today}</Text>
          </View>
          <View style={styles.riskBlock}>
            <Text style={styles.riskLabel}>OVERALL RISK</Text>
            <RiskBadge risk={risk} size="md" />
          </View>
        </View>
      </View>

      {/* ── Stats Row ──────────────────────────── */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{defects.length}</Text>
          <Text style={styles.statLabel}>Total Defects</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statNumber, { color: theme.crack }]}>{crackCount}</Text>
          <Text style={styles.statLabel}>Cracks</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statNumber, { color: theme.mold }]}>{moldCount}</Text>
          <Text style={styles.statLabel}>Mold</Text>
        </View>
      </View>

      {/* ── Defects Table ──────────────────────── */}
      <Text style={globalStyles.sectionTitle}>Defects Detail</Text>
      <View style={styles.table}>
        {/* Table header */}
        <View style={[styles.tableRow, styles.tableHeader]}>
          <Text style={[styles.cell, styles.cellNo]}>#</Text>
          <Text style={[styles.cell, styles.cellType]}>Type</Text>
          <Text style={[styles.cell, styles.cellSev]}>Severity</Text>
          <Text style={[styles.cell, styles.cellConf]}>Conf.</Text>
          <Text style={[styles.cell, styles.cellLoc]}>Location</Text>
        </View>
        {/* Table rows */}
        {defects.map((d: LoggedDefect, i: number) => (
          <View
            key={d.id}
            style={[
              styles.tableRow,
              { backgroundColor: severityRowColor[d.severity] },
            ]}
          >
            <Text style={[styles.cell, styles.cellNo, styles.cellText]}>
              {i + 1}
            </Text>
            <Text style={[styles.cell, styles.cellType, styles.cellText]}>
              {d.type === 'crack' ? '🟠' : '🟢'} {d.type}
            </Text>
            <Text
              style={[
                styles.cell,
                styles.cellSev,
                { color: severityTextColor[d.severity], fontWeight: '700' },
              ]}
            >
              {d.severity}
            </Text>
            <Text style={[styles.cell, styles.cellConf, styles.cellText]}>
              {Math.round(d.confidence * 100)}%
            </Text>
            <Text style={[styles.cell, styles.cellLoc, styles.cellText]}>
              {d.room} — {d.wall}
            </Text>
          </View>
        ))}
      </View>

      {/* ── Recommendations ────────────────────── */}
      <Text style={globalStyles.sectionTitle}>Recommendations</Text>
      {recommendations.map((rec, i) => (
        <View key={i} style={styles.recCard}>
          <Text style={styles.recText}>{rec}</Text>
        </View>
      ))}

      {/* ── Export Buttons ─────────────────────── */}
      <Text style={globalStyles.sectionTitle}>Export</Text>
      <View style={styles.exportRow}>
        <TouchableOpacity style={styles.exportBtn} onPress={handleExportPDF}>
          <Feather name="file" size={18} color={theme.text} />
          <Text style={styles.exportText}>📄 PDF</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={handleExportExcel}>
          <Feather name="grid" size={18} color={theme.text} />
          <Text style={styles.exportText}>📊 Excel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={handleShare}>
          <Feather name="share-2" size={18} color={theme.text} />
          <Text style={styles.exportText}>🔗 Share</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
  },
  // Header
  header: {
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 16,
    marginBottom: 16,
  },
  reportTitle: {
    ...theme.font.title,
    marginBottom: 14,
  },
  headerMeta: {
    flexDirection: 'row',
  },
  metaLabel: {
    color: theme.muted,
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginTop: 6,
  },
  metaValue: {
    color: theme.text,
    fontSize: 13,
    fontWeight: '600',
  },
  riskBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 16,
  },
  riskLabel: {
    color: theme.muted,
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: 'center',
    paddingVertical: 14,
  },
  statNumber: {
    color: theme.text,
    fontSize: 28,
    fontWeight: '800',
  },
  statLabel: {
    color: theme.muted,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  // Table
  table: {
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  tableHeader: {
    backgroundColor: theme.border,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  cell: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.muted,
  },
  cellText: {
    color: theme.text,
    fontWeight: '500',
  },
  cellNo: { width: 24 },
  cellType: { width: 70 },
  cellSev: { width: 68 },
  cellConf: { width: 44 },
  cellLoc: { flex: 1 },
  // Recommendations
  recCard: {
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 14,
    marginBottom: 8,
  },
  recText: {
    color: theme.text,
    fontSize: 13,
    lineHeight: 20,
  },
  // Export
  exportRow: {
    flexDirection: 'row',
    gap: 10,
  },
  exportBtn: {
    flex: 1,
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  exportText: {
    color: theme.text,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
});
