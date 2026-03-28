import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  TextInput,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { PedalPreset, NodeType } from '../types';
import {
  PEDAL_PRESETS,
  GUITAR_PRESETS,
  AMP_PRESETS,
  CAB_PRESETS,
} from '../utils/presets';
import { useToneStore } from '../store/useToneStore';
import { Knob } from './Knob';

const CATEGORIES: { label: string; type: NodeType; presets: PedalPreset[] }[] = [
  { label: '🎸 Guitars', type: 'guitar', presets: GUITAR_PRESETS },
  { label: '⬡ Pedals', type: 'pedal', presets: PEDAL_PRESETS },
  { label: '🔊 Amps', type: 'amp', presets: AMP_PRESETS },
  { label: '📦 Cabs', type: 'cab', presets: CAB_PRESETS },
];

interface PedalPickerProps {
  visible: boolean;
  onClose: () => void;
}

export function PedalPicker({ visible, onClose }: PedalPickerProps) {
  const addNode = useToneStore((s) => s.addNode);
  const [activeCategory, setActiveCategory] = useState(1);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const currentCategory = CATEGORIES[activeCategory];

  const subcategories = useMemo(() => {
    const subs = new Set(currentCategory.presets.map((p) => p.subcategory));
    return Array.from(subs);
  }, [activeCategory]);

  const filteredPresets = useMemo(() => {
    let presets = currentCategory.presets;
    if (activeSubcategory) {
      presets = presets.filter((p) => p.subcategory === activeSubcategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      presets = presets.filter(
        (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
      );
    }
    return presets;
  }, [activeCategory, activeSubcategory, searchQuery]);

  const handleAdd = (preset: PedalPreset) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    addNode(preset);
    onClose();
  };

  const handleCategoryChange = (index: number) => {
    setActiveCategory(index);
    setActiveSubcategory(null);
    setSearchQuery('');
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.handle} />
          <Text style={styles.title}>Add to Chain</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>Done</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            placeholderTextColor="#555"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearSearch}
              onPress={() => setSearchQuery('')}
            >
              <Text style={styles.clearSearchText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Category tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabBar}
          contentContainerStyle={styles.tabBarContent}
        >
          {CATEGORIES.map((cat, i) => (
            <TouchableOpacity
              key={cat.type}
              style={[
                styles.tab,
                activeCategory === i && styles.tabActive,
              ]}
              onPress={() => handleCategoryChange(i)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeCategory === i && styles.tabTextActive,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Subcategory chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.subTabBar}
          contentContainerStyle={styles.subTabBarContent}
        >
          <TouchableOpacity
            style={[
              styles.subTab,
              activeSubcategory === null && styles.subTabActive,
            ]}
            onPress={() => setActiveSubcategory(null)}
          >
            <Text
              style={[
                styles.subTabText,
                activeSubcategory === null && styles.subTabTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>
          {subcategories.map((sub) => (
            <TouchableOpacity
              key={sub}
              style={[
                styles.subTab,
                activeSubcategory === sub && styles.subTabActive,
              ]}
              onPress={() => setActiveSubcategory(sub)}
            >
              <Text
                style={[
                  styles.subTabText,
                  activeSubcategory === sub && styles.subTabTextActive,
                ]}
              >
                {sub}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Preset list */}
        <ScrollView
          style={styles.presetList}
          contentContainerStyle={styles.presetListContent}
          keyboardShouldPersistTaps="handled"
        >
          {filteredPresets.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyText}>No results</Text>
            </View>
          ) : (
            filteredPresets.map((preset) => (
              <TouchableOpacity
                key={preset.name}
                style={[
                  styles.presetCard,
                  { borderColor: preset.color + '50' },
                ]}
                onPress={() => handleAdd(preset)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.presetColorBar,
                    { backgroundColor: preset.color },
                  ]}
                />
                <View style={styles.presetInfo}>
                  <Text style={styles.presetBrand}>{preset.brand}</Text>
                  <Text style={[styles.presetName, { color: preset.color }]}>
                    {preset.name}
                  </Text>
                </View>
                {preset.knobs.length > 0 && (
                  <View style={styles.presetKnobs}>
                    {preset.knobs.map((knob, i) => (
                      <Knob
                        key={i}
                        name={knob.name}
                        value={knob.value}
                        color={preset.color}
                        size={22}
                      />
                    ))}
                  </View>
                )}
                <View style={styles.addBadge}>
                  <Text style={styles.addBadgeText}>+</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  header: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#444',
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    position: 'absolute',
    right: 20,
    top: 28,
  },
  closeBtnText: {
    color: '#FF6B35',
    fontSize: 16,
    fontWeight: '600',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    position: 'relative',
  },
  searchInput: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#fff',
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#222',
  },
  clearSearch: {
    position: 'absolute',
    right: 28,
    top: 20,
  },
  clearSearchText: {
    color: '#555',
    fontSize: 16,
  },
  tabBar: {
    flexGrow: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  tabBarContent: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
  },
  tabActive: {
    backgroundColor: '#FF6B35',
  },
  tabText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#fff',
  },
  subTabBar: {
    flexGrow: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  subTabBarContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 6,
  },
  subTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#222',
  },
  subTabActive: {
    backgroundColor: '#222',
    borderColor: '#FF6B35',
  },
  subTabText: {
    color: '#666',
    fontSize: 12,
    fontWeight: '600',
  },
  subTabTextActive: {
    color: '#FF6B35',
  },
  presetList: {
    flex: 1,
  },
  presetListContent: {
    padding: 16,
    gap: 12,
  },
  presetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  presetColorBar: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  presetInfo: {
    flex: 1,
  },
  presetBrand: {
    color: '#888',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  presetName: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 1,
  },
  presetType: {
    color: '#555',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 2,
  },
  presetKnobs: {
    flexDirection: 'row',
    gap: 4,
    marginRight: 12,
  },
  addBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBadgeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 36,
    marginBottom: 12,
  },
  emptyText: {
    color: '#555',
    fontSize: 14,
  },
});
