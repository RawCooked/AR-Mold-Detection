import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { theme } from '../constants/theme';
import { mockDetections } from '../constants/mockData';
import type { Detection } from '../constants/mockData';
import BoundingBox from '../components/BoundingBox';
import ScanSweep from '../components/ScanSweep';

// Conditionally import expo-camera (not available on web)
let CameraView: React.ComponentType<any> | null = null;
let useCameraPermissions: (() => [any, () => Promise<any>]) | null = null;

if (Platform.OS !== 'web') {
  try {
    const cam = require('expo-camera');
    CameraView = cam.CameraView;
    useCameraPermissions = cam.useCameraPermissions;
  } catch {
    // Camera not available
  }
}

const ROOMS = ['Kitchen', 'Living Room', 'Bedroom', 'Bathroom', 'Hallway'];
const WALLS = ['North Wall', 'South Wall', 'East Wall', 'West Wall'];

export default function ScanScreen() {
  const router = useRouter();
  const isWeb = Platform.OS === 'web';

  // Only use camera hooks on native
  const cameraPerms = !isWeb && useCameraPermissions ? useCameraPermissions() : null;
  const permission = cameraPerms ? cameraPerms[0] : null;
  const requestPermission = cameraPerms ? cameraPerms[1] : null;

  const [isScanning, setIsScanning] = useState(true);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [capturedCount, setCapturedCount] = useState(0);
  const [roomIndex, setRoomIndex] = useState(0);
  const [wallIndex, setWallIndex] = useState(0);

  // Simulate ML detection after 2s
  useEffect(() => {
    if (!isScanning) return;
    setDetections([]);
    const timer = setTimeout(() => {
      setDetections(mockDetections);
      setIsScanning(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [isScanning]);

  const handleCapture = () => {
    setCapturedCount((prev) => prev + detections.length);
    Alert.alert(
      'Captured',
      `${detections.length} defect(s) logged for ${ROOMS[roomIndex]} — ${WALLS[wallIndex]}.`
    );
  };

  const handleDone = () => {
    router.push('/review');
  };

  const cycleRoom = () => {
    setRoomIndex((prev) => (prev + 1) % ROOMS.length);
  };

  const cycleWall = () => {
    setWallIndex((prev) => (prev + 1) % WALLS.length);
  };

  const handleRescan = () => {
    setIsScanning(true);
  };

  // Permission handling (native only)
  if (!isWeb) {
    if (!permission) {
      return (
        <View style={styles.centered}>
          <Text style={styles.permText}>Requesting camera permission…</Text>
        </View>
      );
    }

    if (!permission.granted) {
      return (
        <View style={styles.centered}>
          <Feather name="camera-off" size={48} color={theme.muted} />
          <Text style={styles.permText}>Camera access is required to scan walls.</Text>
          <TouchableOpacity style={styles.grantBtn} onPress={requestPermission!}>
            <Text style={styles.grantBtnText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      );
    }
  }

  // Camera content (inner views shared between web mock and native camera)
  const cameraOverlayContent = (
    <>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.topChip} onPress={cycleRoom}>
          <Feather name="home" size={14} color={theme.text} />
          <Text style={styles.topChipText}>{ROOMS[roomIndex]}</Text>
          <Feather name="chevron-down" size={12} color={theme.muted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.topChip} onPress={cycleWall}>
          <Feather name="compass" size={14} color={theme.text} />
          <Text style={styles.topChipText}>{WALLS[wallIndex]}</Text>
          <Feather name="chevron-down" size={12} color={theme.muted} />
        </TouchableOpacity>
      </View>

      {/* Scan sweep animation */}
      {isScanning && <ScanSweep />}

      {/* Scanning indicator */}
      {isScanning && (
        <View style={styles.scanningBanner}>
          <Text style={styles.scanningText}>🔍 Scanning for defects…</Text>
        </View>
      )}

      {/* Bounding boxes */}
      {detections.map((det) => (
        <BoundingBox key={det.id} detection={det} />
      ))}
    </>
  );

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Camera Feed or Web Mock */}
      {isWeb || !CameraView ? (
        <View style={[styles.camera, styles.webCameraMock]}>
          <Feather name="video" size={40} color={theme.muted} style={{ position: 'absolute', top: '50%', alignSelf: 'center', opacity: 0.3 }} />
          <Text style={styles.webCameraLabel}>📷 Simulated Camera Feed</Text>
          {cameraOverlayContent}
        </View>
      ) : (
        <CameraView style={styles.camera} facing="back">
          {cameraOverlayContent}
        </CameraView>
      )}

      {/* Bottom panel */}
      <View style={styles.bottomPanel}>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Feather name="alert-triangle" size={16} color={theme.accent} />
            <Text style={styles.statText}>
              {detections.length} defect{detections.length !== 1 ? 's' : ''} detected
            </Text>
          </View>
          {capturedCount > 0 && (
            <Text style={styles.capturedText}>{capturedCount} total logged</Text>
          )}
        </View>

        <View style={styles.buttonRow}>
          {!isScanning && (
            <TouchableOpacity style={styles.rescanBtn} onPress={handleRescan}>
              <Feather name="refresh-cw" size={16} color={theme.text} />
              <Text style={styles.rescanBtnText}>Rescan</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.captureBtn, isScanning && styles.btnDisabled]}
            onPress={handleCapture}
            disabled={isScanning}
          >
            <Text style={styles.captureBtnText}>📸 Capture & Log</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.doneBtn} onPress={handleDone}>
            <Text style={styles.doneBtnText}>✅ Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  webCameraMock: {
    backgroundColor: '#1a1f2e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webCameraLabel: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    color: theme.muted,
    fontSize: 12,
    fontWeight: '600',
    backgroundColor: 'rgba(15,17,23,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    zIndex: 30,
  },
  centered: {
    flex: 1,
    backgroundColor: theme.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  permText: {
    color: theme.text,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  grantBtn: {
    backgroundColor: theme.accent,
    borderRadius: theme.radius,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  grantBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  // Top bar
  topBar: {
    position: 'absolute',
    top: 50,
    left: 12,
    right: 12,
    flexDirection: 'row',
    gap: 8,
    zIndex: 30,
  },
  topChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(15,17,23,0.85)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.border,
  },
  topChipText: {
    color: theme.text,
    fontSize: 12,
    fontWeight: '600',
  },
  // Scanning banner
  scanningBanner: {
    position: 'absolute',
    top: '45%',
    alignSelf: 'center',
    backgroundColor: 'rgba(15,17,23,0.8)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    zIndex: 25,
  },
  scanningText: {
    color: theme.text,
    fontSize: 14,
    fontWeight: '600',
  },
  // Bottom panel
  bottomPanel: {
    backgroundColor: theme.surface,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statText: {
    color: theme.text,
    fontSize: 14,
    fontWeight: '600',
  },
  capturedText: {
    color: theme.muted,
    fontSize: 12,
    fontFamily: 'monospace',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  rescanBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: theme.bg,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    paddingVertical: 12,
  },
  rescanBtnText: {
    color: theme.text,
    fontSize: 13,
    fontWeight: '600',
  },
  captureBtn: {
    flex: 2,
    backgroundColor: theme.accent,
    borderRadius: theme.radius,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  doneBtn: {
    flex: 1,
    backgroundColor: theme.success,
    borderRadius: theme.radius,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  btnDisabled: {
    opacity: 0.5,
  },
});
