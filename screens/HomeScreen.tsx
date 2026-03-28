import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useToneStore } from '../store/useToneStore';
import { formatDate } from '../utils/helpers';

interface HomeScreenProps {
  onCreateTone: () => void;
  onLoadSnapshot: (snapshotId: string) => void;
}

export function HomeScreen({ onCreateTone, onLoadSnapshot }: HomeScreenProps) {
  const snapshots = useToneStore((s) => s.snapshots);
  const deleteSnapshot = useToneStore((s) => s.deleteSnapshot);

  // Group snapshots by name
  const grouped = snapshots.reduce(
    (acc, snap) => {
      if (!acc[snap.name]) acc[snap.name] = [];
      acc[snap.name].push(snap);
      return acc;
    },
    {} as Record<string, typeof snapshots>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Hero section */}
      <View style={styles.hero}>
        <Text style={styles.logo}>⚡ ToneHub</Text>
        <Text style={styles.tagline}>GitHub for Guitar Tones</Text>
        <Text style={styles.description}>
          Build your signal chain. Save. Version. Share.
        </Text>

        <TouchableOpacity style={styles.createButton} onPress={onCreateTone}>
          <Text style={styles.createButtonText}>+ Create Tone</Text>
        </TouchableOpacity>
      </View>

      {/* Saved tones */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SAVED TONES</Text>
        {snapshots.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🎛️</Text>
            <Text style={styles.emptyText}>No saved tones yet</Text>
            <Text style={styles.emptySubtext}>
              Create your first signal chain and save it
            </Text>
          </View>
        ) : (
          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {Object.entries(grouped).map(([name, versions]) => {
              const latest = versions[0];
              return (
                <TouchableOpacity
                  key={name}
                  style={styles.toneCard}
                  onPress={() => onLoadSnapshot(latest.id)}
                  activeOpacity={0.7}
                >
                  {/* Chain preview dots */}
                  <View style={styles.chainDots}>
                    {latest.chain.map((node, i) => (
                      <View
                        key={i}
                        style={[
                          styles.chainDot,
                          { backgroundColor: node.color },
                        ]}
                      />
                    ))}
                  </View>

                  <View style={styles.toneCardContent}>
                    <View style={styles.toneCardHeader}>
                      <Text style={styles.toneName}>{name}</Text>
                      <View style={styles.versionBadge}>
                        <Text style={styles.versionText}>
                          v{latest.version}
                        </Text>
                      </View>
                    </View>

                    {latest.memo ? (
                      <Text style={styles.toneMemo} numberOfLines={1}>
                        {latest.memo}
                      </Text>
                    ) : null}

                    <View style={styles.toneCardFooter}>
                      <Text style={styles.toneDate}>
                        {formatDate(latest.createdAt)}
                      </Text>
                      <Text style={styles.nodeCount}>
                        {latest.chain.length} nodes
                      </Text>
                      {versions.length > 1 && (
                        <Text style={styles.versionCount}>
                          {versions.length} versions
                        </Text>
                      )}
                    </View>

                    {/* Chain summary */}
                    <Text style={styles.chainSummary} numberOfLines={1}>
                      {latest.chain.map((n) => n.name).join(' → ')}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  hero: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  logo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FF6B35',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 16,
    fontWeight: '600',
    color: '#888',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#555',
    marginBottom: 20,
  },
  createButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  createButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  section: {
    flex: 1,
    paddingTop: 20,
  },
  sectionTitle: {
    color: '#555',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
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
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  toneCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#222',
  },
  chainDots: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 10,
  },
  chainDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  toneCardContent: {},
  toneCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  toneName: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
  },
  versionBadge: {
    backgroundColor: '#FF6B35' + '30',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 8,
  },
  versionText: {
    color: '#FF6B35',
    fontSize: 11,
    fontWeight: '700',
  },
  toneMemo: {
    color: '#777',
    fontSize: 13,
    marginBottom: 6,
  },
  toneCardFooter: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 6,
  },
  toneDate: {
    color: '#555',
    fontSize: 11,
  },
  nodeCount: {
    color: '#555',
    fontSize: 11,
  },
  versionCount: {
    color: '#FF6B35',
    fontSize: 11,
    fontWeight: '600',
  },
  chainSummary: {
    color: '#444',
    fontSize: 11,
    fontStyle: 'italic',
  },
});
