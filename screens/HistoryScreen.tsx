import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useToneStore } from '../store/useToneStore';
import { formatDate } from '../utils/helpers';

interface HistoryScreenProps {
  onBack: () => void;
}

export function HistoryScreen({ onBack }: HistoryScreenProps) {
  const snapshots = useToneStore((s) => s.snapshots);
  const loadSnapshot = useToneStore((s) => s.loadSnapshot);
  const deleteSnapshot = useToneStore((s) => s.deleteSnapshot);
  const activeSnapshotId = useToneStore((s) => s.activeSnapshotId);

  const handleLoad = (id: string, name: string) => {
    Alert.alert('Load Tone', `Load "${name}" into the builder?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Load',
        onPress: () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          loadSnapshot(id);
          onBack();
        },
      },
    ]);
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert('Delete Version', `Delete "${name}"? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          deleteSnapshot(id);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backBtnText}>← Builder</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>TONE HISTORY</Text>
        <View style={styles.backBtn} />
      </View>

      {/* Timeline */}
      {snapshots.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyText}>No history yet</Text>
          <Text style={styles.emptySubtext}>
            Save a tone snapshot to start building history
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Git-like commit log header */}
          <View style={styles.logHeader}>
            <Text style={styles.logHeaderText}>
              {snapshots.length} commit{snapshots.length !== 1 ? 's' : ''}
            </Text>
          </View>

          {snapshots.map((snapshot, index) => {
            const isActive = snapshot.id === activeSnapshotId;
            const isFirst = index === 0;

            return (
              <View key={snapshot.id} style={styles.timelineItem}>
                {/* Git timeline line */}
                <View style={styles.timelineLine}>
                  <View
                    style={[
                      styles.timelineDot,
                      isActive && styles.timelineDotActive,
                      isFirst && styles.timelineDotFirst,
                    ]}
                  />
                  {index < snapshots.length - 1 && (
                    <View style={styles.timelineConnector} />
                  )}
                </View>

                {/* Commit card */}
                <TouchableOpacity
                  style={[
                    styles.commitCard,
                    isActive && styles.commitCardActive,
                  ]}
                  onPress={() => handleLoad(snapshot.id, snapshot.name)}
                  onLongPress={() =>
                    handleDelete(snapshot.id, snapshot.name)
                  }
                  activeOpacity={0.7}
                >
                  <View style={styles.commitHeader}>
                    <Text style={styles.commitName}>{snapshot.name}</Text>
                    <View
                      style={[
                        styles.versionTag,
                        isActive && styles.versionTagActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.versionTagText,
                          isActive && styles.versionTagTextActive,
                        ]}
                      >
                        v{snapshot.version}
                      </Text>
                    </View>
                  </View>

                  {snapshot.memo ? (
                    <Text style={styles.commitMemo}>{snapshot.memo}</Text>
                  ) : null}

                  {/* Chain summary */}
                  <View style={styles.chainRow}>
                    {snapshot.chain.map((node, i) => (
                      <View key={i} style={styles.chainNodeMini}>
                        <View
                          style={[
                            styles.miniDot,
                            { backgroundColor: node.color },
                          ]}
                        />
                        <Text style={styles.miniName} numberOfLines={1}>
                          {node.name}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <View style={styles.commitFooter}>
                    <Text style={styles.commitDate}>
                      {formatDate(snapshot.createdAt)}
                    </Text>
                    <Text style={styles.commitHash}>
                      #{snapshot.id.slice(0, 7)}
                    </Text>
                  </View>

                  {isActive && (
                    <View style={styles.headBadge}>
                      <Text style={styles.headBadgeText}>HEAD</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  backBtn: {
    width: 80,
  },
  backBtnText: {
    color: '#FF6B35',
    fontSize: 14,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    color: '#555',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptySubtext: {
    color: '#333',
    fontSize: 13,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  logHeader: {
    paddingBottom: 12,
    marginBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  logHeaderText: {
    color: '#666',
    fontSize: 13,
    fontWeight: '600',
  },
  timelineItem: {
    flexDirection: 'row',
    marginTop: 0,
  },
  timelineLine: {
    width: 30,
    alignItems: 'center',
    paddingTop: 18,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#333',
    borderWidth: 2,
    borderColor: '#555',
    zIndex: 1,
  },
  timelineDotActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  timelineDotFirst: {
    borderColor: '#FF6B35',
  },
  timelineConnector: {
    flex: 1,
    width: 2,
    backgroundColor: '#222',
    marginTop: -2,
  },
  commitCard: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    padding: 14,
    marginLeft: 8,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#222',
  },
  commitCardActive: {
    borderColor: '#FF6B35' + '50',
  },
  commitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  commitName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  versionTag: {
    backgroundColor: '#222',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  versionTagActive: {
    backgroundColor: '#FF6B35' + '30',
  },
  versionTagText: {
    color: '#666',
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'Courier',
  },
  versionTagTextActive: {
    color: '#FF6B35',
  },
  commitMemo: {
    color: '#777',
    fontSize: 12,
    marginBottom: 8,
  },
  chainRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },
  chainNodeMini: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  miniDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  miniName: {
    color: '#888',
    fontSize: 10,
    fontWeight: '600',
    maxWidth: 80,
  },
  commitFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  commitDate: {
    color: '#444',
    fontSize: 11,
  },
  commitHash: {
    color: '#444',
    fontSize: 11,
    fontFamily: 'Courier',
  },
  headBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  headBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
