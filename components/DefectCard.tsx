import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { theme } from '../constants/theme';
import type { LoggedDefect, Severity } from '../constants/mockData';

interface DefectCardProps {
  defect: LoggedDefect;
  onNotesChange: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

const severityColor: Record<Severity, string> = {
  Critical: theme.danger,
  Moderate: theme.warning,
  Minor: theme.success,
};

export default function DefectCard({ defect, onNotesChange, onDelete }: DefectCardProps) {
  const typeColor = defect.type === 'crack' ? theme.crack : theme.mold;
  const icon = defect.type === 'crack' ? '🟠' : '🟢';
  const confidencePct = Math.round(defect.confidence * 100);

  return (
    <View style={styles.card}>
      {/* Photo placeholder */}
      <View style={styles.photoPlaceholder}>
        <Text style={styles.photoText}>Photo</Text>
      </View>

      {/* Details */}
      <View style={styles.details}>
        <View style={styles.row}>
          <Text style={[styles.typeLabel, { color: typeColor }]}>
            {icon} {defect.type.charAt(0).toUpperCase() + defect.type.slice(1)}
          </Text>
          <View style={[styles.severityBadge, { backgroundColor: severityColor[defect.severity] }]}>
            <Text style={styles.severityText}>{defect.severity}</Text>
          </View>
        </View>

        <Text style={styles.confidence}>Confidence: {confidencePct}%</Text>
        <Text style={styles.location}>
          📍 {defect.room} — {defect.wall}
        </Text>

        <TextInput
          style={styles.notesInput}
          placeholder="Inspector notes…"
          placeholderTextColor={theme.muted}
          value={defect.notes}
          onChangeText={(text) => onNotesChange(defect.id, text)}
          multiline
        />
      </View>

      {/* Delete button */}
      <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(defect.id)}>
        <Feather name="trash-2" size={18} color={theme.danger} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
  },
  photoPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: theme.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  photoText: {
    color: theme.muted,
    fontSize: 10,
    fontWeight: '600',
  },
  details: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginRight: 8,
  },
  severityBadge: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  severityText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  confidence: {
    color: theme.muted,
    fontSize: 11,
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  location: {
    color: theme.text,
    fontSize: 12,
    marginBottom: 6,
  },
  notesInput: {
    backgroundColor: theme.bg,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: theme.border,
    color: theme.text,
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 6,
    minHeight: 32,
  },
  deleteBtn: {
    paddingLeft: 8,
    justifyContent: 'center',
  },
});
