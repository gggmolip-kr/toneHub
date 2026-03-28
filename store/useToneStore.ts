import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChainNode, ToneSnapshot, PedalPreset } from '../types';
import { generateId } from '../utils/helpers';

interface ToneState {
  // Current chain being edited
  chain: ChainNode[];
  // All saved snapshots
  snapshots: ToneSnapshot[];
  // Currently loaded snapshot id
  activeSnapshotId: string | null;

  // Chain actions
  addNode: (preset: PedalPreset) => void;
  removeNode: (id: string) => void;
  reorderChain: (fromIndex: number, toIndex: number) => void;
  updateKnob: (nodeId: string, knobIndex: number, value: number) => void;
  clearChain: () => void;
  loadChain: (chain: ChainNode[]) => void;

  // Snapshot actions
  saveSnapshot: (name: string, memo: string) => void;
  loadSnapshot: (snapshotId: string) => void;
  deleteSnapshot: (snapshotId: string) => void;
}

export const useToneStore = create<ToneState>()(
  persist(
    (set, get) => ({
      chain: [],
      snapshots: [],
      activeSnapshotId: null,

      addNode: (preset: PedalPreset) => {
        const node: ChainNode = {
          id: generateId(),
          type: preset.type,
          name: preset.name,
          color: preset.color,
          knobs: preset.knobs.map((k) => ({ ...k })),
        };
        set((state) => {
          const chain = [...state.chain];
          // Insert pedals before amp/cab, guitars at start
          if (preset.type === 'guitar') {
            chain.unshift(node);
          } else if (preset.type === 'amp') {
            const cabIndex = chain.findIndex((n) => n.type === 'cab');
            if (cabIndex >= 0) {
              chain.splice(cabIndex, 0, node);
            } else {
              chain.push(node);
            }
          } else if (preset.type === 'cab') {
            chain.push(node);
          } else {
            // Pedal: insert before first amp or cab
            const ampIndex = chain.findIndex(
              (n) => n.type === 'amp' || n.type === 'cab'
            );
            if (ampIndex >= 0) {
              chain.splice(ampIndex, 0, node);
            } else {
              chain.push(node);
            }
          }
          return { chain };
        });
      },

      removeNode: (id: string) => {
        set((state) => ({
          chain: state.chain.filter((n) => n.id !== id),
        }));
      },

      reorderChain: (fromIndex: number, toIndex: number) => {
        set((state) => {
          const chain = [...state.chain];
          const [moved] = chain.splice(fromIndex, 1);
          chain.splice(toIndex, 0, moved);
          return { chain };
        });
      },

      updateKnob: (nodeId: string, knobIndex: number, value: number) => {
        set((state) => ({
          chain: state.chain.map((node) =>
            node.id === nodeId
              ? {
                  ...node,
                  knobs: node.knobs.map((k, i) =>
                    i === knobIndex ? { ...k, value } : k
                  ),
                }
              : node
          ),
        }));
      },

      clearChain: () => {
        set({ chain: [], activeSnapshotId: null });
      },

      loadChain: (chain: ChainNode[]) => {
        set({ chain: chain.map((n) => ({ ...n, knobs: n.knobs.map((k) => ({ ...k })) })) });
      },

      saveSnapshot: (name: string, memo: string) => {
        const { chain, snapshots, activeSnapshotId } = get();
        // Calculate version: if editing existing snapshot group, increment
        const existingVersions = snapshots.filter((s) => s.name === name);
        const version = existingVersions.length > 0
          ? Math.max(...existingVersions.map((s) => s.version)) + 1
          : 1;

        const snapshot: ToneSnapshot = {
          id: generateId(),
          name,
          memo,
          chain: chain.map((n) => ({ ...n, knobs: n.knobs.map((k) => ({ ...k })) })),
          createdAt: Date.now(),
          version,
        };

        set((state) => ({
          snapshots: [snapshot, ...state.snapshots],
          activeSnapshotId: snapshot.id,
        }));
      },

      loadSnapshot: (snapshotId: string) => {
        const { snapshots } = get();
        const snapshot = snapshots.find((s) => s.id === snapshotId);
        if (snapshot) {
          set({
            chain: snapshot.chain.map((n) => ({
              ...n,
              id: generateId(), // New IDs for loaded chain
              knobs: n.knobs.map((k) => ({ ...k })),
            })),
            activeSnapshotId: snapshotId,
          });
        }
      },

      deleteSnapshot: (snapshotId: string) => {
        set((state) => ({
          snapshots: state.snapshots.filter((s) => s.id !== snapshotId),
          activeSnapshotId:
            state.activeSnapshotId === snapshotId
              ? null
              : state.activeSnapshotId,
        }));
      },
    }),
    {
      name: 'tonehub-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
