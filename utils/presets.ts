import { PedalPreset } from '../types';

// ─── Guitars ─────────────────────────────────────────────
export const GUITAR_PRESETS: PedalPreset[] = [
  // Single Coil
  { brand: 'Fender', name: 'Stratocaster', type: 'guitar', subcategory: 'Single Coil', color: '#FFCA28', knobs: [{ name: 'Volume', value: 80 }, { name: 'Tone', value: 70 }] },
  { brand: 'Fender', name: 'Telecaster', type: 'guitar', subcategory: 'Single Coil', color: '#F5DEB3', knobs: [{ name: 'Volume', value: 75 }, { name: 'Tone', value: 72 }] },
  { brand: 'Fender', name: 'Jazzmaster', type: 'guitar', subcategory: 'Single Coil', color: '#90CAF9', knobs: [{ name: 'Volume', value: 78 }, { name: 'Tone', value: 65 }] },
  { brand: 'Fender', name: 'Jaguar', type: 'guitar', subcategory: 'Single Coil', color: '#CE93D8', knobs: [{ name: 'Volume', value: 76 }, { name: 'Tone', value: 68 }] },
  { brand: 'Fender', name: 'Mustang', type: 'guitar', subcategory: 'Single Coil', color: '#EF9A9A', knobs: [{ name: 'Volume', value: 74 }, { name: 'Tone', value: 70 }] },
  // Humbucker
  { brand: 'Gibson', name: 'Les Paul Standard', type: 'guitar', subcategory: 'Humbucker', color: '#D4A017', knobs: [{ name: 'Volume', value: 85 }, { name: 'Tone', value: 65 }] },
  { brand: 'Gibson', name: 'SG Standard', type: 'guitar', subcategory: 'Humbucker', color: '#E53935', knobs: [{ name: 'Volume', value: 82 }, { name: 'Tone', value: 60 }] },
  { brand: 'Gibson', name: 'ES-335', type: 'guitar', subcategory: 'Humbucker', color: '#FF8A65', knobs: [{ name: 'Volume', value: 80 }, { name: 'Tone', value: 68 }] },
  { brand: 'Gibson', name: 'Flying V', type: 'guitar', subcategory: 'Humbucker', color: '#212121', knobs: [{ name: 'Volume', value: 88 }, { name: 'Tone', value: 55 }] },
  { brand: 'Gibson', name: 'Explorer', type: 'guitar', subcategory: 'Humbucker', color: '#4E342E', knobs: [{ name: 'Volume', value: 86 }, { name: 'Tone', value: 58 }] },
  { brand: 'PRS', name: 'Custom 24', type: 'guitar', subcategory: 'Humbucker', color: '#7B1FA2', knobs: [{ name: 'Volume', value: 83 }, { name: 'Tone', value: 66 }] },
  { brand: 'PRS', name: 'McCarty 594', type: 'guitar', subcategory: 'Humbucker', color: '#6A1B9A', knobs: [{ name: 'Volume', value: 82 }, { name: 'Tone', value: 68 }] },
  // P90
  { brand: 'Gibson', name: 'Les Paul Junior', type: 'guitar', subcategory: 'P90', color: '#FFA726', knobs: [{ name: 'Volume', value: 84 }, { name: 'Tone', value: 62 }] },
  { brand: 'Gibson', name: 'SG Special', type: 'guitar', subcategory: 'P90', color: '#EF5350', knobs: [{ name: 'Volume', value: 82 }, { name: 'Tone', value: 64 }] },
  { brand: 'Epiphone', name: 'Casino', type: 'guitar', subcategory: 'P90', color: '#FFCC80', knobs: [{ name: 'Volume', value: 78 }, { name: 'Tone', value: 67 }] },
  // Extended Range
  { brand: 'Ibanez', name: 'RG7421', type: 'guitar', subcategory: 'Extended Range', color: '#37474F', knobs: [{ name: 'Volume', value: 90 }, { name: 'Tone', value: 50 }] },
  { brand: 'Strandberg', name: 'Boden 8', type: 'guitar', subcategory: 'Extended Range', color: '#263238', knobs: [{ name: 'Volume', value: 90 }, { name: 'Tone', value: 48 }] },
  { brand: 'Fender', name: 'Baritone Telecaster', type: 'guitar', subcategory: 'Extended Range', color: '#8D6E63', knobs: [{ name: 'Volume', value: 80 }, { name: 'Tone', value: 55 }] },
  { brand: 'Jackson', name: 'Soloist SL7', type: 'guitar', subcategory: 'Extended Range', color: '#424242', knobs: [{ name: 'Volume', value: 88 }, { name: 'Tone', value: 52 }] },
  // Bass
  { brand: 'Fender', name: 'Precision Bass', type: 'guitar', subcategory: 'Bass', color: '#5C6BC0', knobs: [{ name: 'Volume', value: 80 }, { name: 'Tone', value: 60 }] },
  { brand: 'Fender', name: 'Jazz Bass', type: 'guitar', subcategory: 'Bass', color: '#42A5F5', knobs: [{ name: 'Volume', value: 78 }, { name: 'Tone', value: 65 }] },
  { brand: 'Music Man', name: 'StingRay', type: 'guitar', subcategory: 'Bass', color: '#FDD835', knobs: [{ name: 'Volume', value: 82 }, { name: 'Tone', value: 58 }] },
  { brand: 'Rickenbacker', name: '4003', type: 'guitar', subcategory: 'Bass', color: '#FF7043', knobs: [{ name: 'Volume', value: 80 }, { name: 'Tone', value: 62 }] },
];

// ─── Pedals ──────────────────────────────────────────────
export const PEDAL_PRESETS: PedalPreset[] = [
  // Overdrive
  { brand: 'Ibanez', name: 'Tube Screamer TS9', type: 'pedal', subcategory: 'Overdrive', color: '#4CAF50', knobs: [{ name: 'Drive', value: 50 }, { name: 'Tone', value: 60 }, { name: 'Level', value: 70 }] },
  { brand: 'Ibanez', name: 'Tube Screamer TS808', type: 'pedal', subcategory: 'Overdrive', color: '#388E3C', knobs: [{ name: 'Drive', value: 48 }, { name: 'Tone', value: 58 }, { name: 'Level', value: 72 }] },
  { brand: 'Fulltone', name: 'OCD', type: 'pedal', subcategory: 'Overdrive', color: '#FDD835', knobs: [{ name: 'Drive', value: 55 }, { name: 'Tone', value: 58 }, { name: 'Volume', value: 65 }] },
  { brand: 'Klon', name: 'Centaur', type: 'pedal', subcategory: 'Overdrive', color: '#FFD54F', knobs: [{ name: 'Gain', value: 45 }, { name: 'Treble', value: 55 }, { name: 'Output', value: 70 }] },
  { brand: 'BOSS', name: 'BD-2 Blues Driver', type: 'pedal', subcategory: 'Overdrive', color: '#2196F3', knobs: [{ name: 'Gain', value: 52 }, { name: 'Tone', value: 60 }, { name: 'Level', value: 68 }] },
  { brand: 'BOSS', name: 'SD-1 Super Overdrive', type: 'pedal', subcategory: 'Overdrive', color: '#FFC107', knobs: [{ name: 'Drive', value: 50 }, { name: 'Tone', value: 55 }, { name: 'Level', value: 65 }] },
  { brand: 'Electro-Harmonix', name: 'Soul Food', type: 'pedal', subcategory: 'Overdrive', color: '#A5D6A7', knobs: [{ name: 'Drive', value: 48 }, { name: 'Treble', value: 55 }, { name: 'Volume', value: 72 }] },
  { brand: 'JHS', name: 'Morning Glory', type: 'pedal', subcategory: 'Overdrive', color: '#FFF176', knobs: [{ name: 'Drive', value: 42 }, { name: 'Tone', value: 62 }, { name: 'Volume', value: 70 }] },
  { brand: 'Walrus Audio', name: 'Voyager', type: 'pedal', subcategory: 'Overdrive', color: '#80CBC4', knobs: [{ name: 'Gain', value: 50 }, { name: 'Tone', value: 55 }, { name: 'Volume', value: 68 }] },
  // Distortion
  { brand: 'BOSS', name: 'DS-1 Distortion', type: 'pedal', subcategory: 'Distortion', color: '#FF6F00', knobs: [{ name: 'Dist', value: 55 }, { name: 'Tone', value: 50 }, { name: 'Level', value: 60 }] },
  { brand: 'ProCo', name: 'RAT 2', type: 'pedal', subcategory: 'Distortion', color: '#212121', knobs: [{ name: 'Distortion', value: 60 }, { name: 'Filter', value: 45 }, { name: 'Volume', value: 55 }] },
  { brand: 'BOSS', name: 'HM-2 Heavy Metal', type: 'pedal', subcategory: 'Distortion', color: '#FF8F00', knobs: [{ name: 'Dist', value: 70 }, { name: 'Low', value: 60 }, { name: 'High', value: 55 }, { name: 'Level', value: 50 }] },
  { brand: 'BOSS', name: 'MT-2 Metal Zone', type: 'pedal', subcategory: 'Distortion', color: '#616161', knobs: [{ name: 'Dist', value: 75 }, { name: 'Mid', value: 40 }, { name: 'Level', value: 50 }] },
  { brand: 'MXR', name: 'Distortion+', type: 'pedal', subcategory: 'Distortion', color: '#FFC400', knobs: [{ name: 'Distortion', value: 58 }, { name: 'Output', value: 55 }] },
  { brand: 'Sunn O)))', name: 'Life Pedal', type: 'pedal', subcategory: 'Distortion', color: '#1B5E20', knobs: [{ name: 'Gain', value: 80 }, { name: 'Boost', value: 65 }, { name: 'Voice', value: 50 }] },
  // Fuzz
  { brand: 'Dunlop', name: 'Fuzz Face', type: 'pedal', subcategory: 'Fuzz', color: '#F44336', knobs: [{ name: 'Fuzz', value: 75 }, { name: 'Volume', value: 55 }] },
  { brand: 'Sola Sound', name: 'Tone Bender MkII', type: 'pedal', subcategory: 'Fuzz', color: '#9C27B0', knobs: [{ name: 'Level', value: 60 }, { name: 'Attack', value: 70 }] },
  { brand: 'Zvex', name: 'Fuzz Factory', type: 'pedal', subcategory: 'Fuzz', color: '#E040FB', knobs: [{ name: 'Gate', value: 50 }, { name: 'Comp', value: 55 }, { name: 'Drive', value: 65 }, { name: 'Stab', value: 60 }] },
  { brand: 'Electro-Harmonix', name: 'Big Muff Pi', type: 'pedal', subcategory: 'Fuzz', color: '#E91E63', knobs: [{ name: 'Sustain', value: 70 }, { name: 'Tone', value: 50 }, { name: 'Volume', value: 55 }] },
  { brand: 'Way Huge', name: 'Swollen Pickle', type: 'pedal', subcategory: 'Fuzz', color: '#2E7D32', knobs: [{ name: 'Sustain', value: 68 }, { name: 'Filter', value: 50 }, { name: 'Volume', value: 58 }] },
  // Delay
  { brand: 'BOSS', name: 'DD-3 Digital Delay', type: 'pedal', subcategory: 'Delay', color: '#AB47BC', knobs: [{ name: 'Time', value: 45 }, { name: 'Feedback', value: 35 }, { name: 'Mix', value: 50 }] },
  { brand: 'BOSS', name: 'DD-8 Digital Delay', type: 'pedal', subcategory: 'Delay', color: '#7B1FA2', knobs: [{ name: 'Time', value: 48 }, { name: 'Feedback', value: 38 }, { name: 'Mix', value: 45 }] },
  { brand: 'MXR', name: 'Carbon Copy', type: 'pedal', subcategory: 'Delay', color: '#2E7D32', knobs: [{ name: 'Delay', value: 50 }, { name: 'Mix', value: 40 }, { name: 'Regen', value: 35 }] },
  { brand: 'Electro-Harmonix', name: 'Memory Man', type: 'pedal', subcategory: 'Delay', color: '#5C6BC0', knobs: [{ name: 'Delay', value: 55 }, { name: 'Feedback', value: 40 }, { name: 'Blend', value: 45 }] },
  { brand: 'Strymon', name: 'Timeline', type: 'pedal', subcategory: 'Delay', color: '#0097A7', knobs: [{ name: 'Time', value: 50 }, { name: 'Repeats', value: 38 }, { name: 'Mix', value: 42 }] },
  { brand: 'Roland', name: 'RE-201 Space Echo', type: 'pedal', subcategory: 'Delay', color: '#8D6E63', knobs: [{ name: 'Echo', value: 48 }, { name: 'Intensity', value: 42 }, { name: 'Volume', value: 55 }] },
  { brand: 'TC Electronic', name: 'Flashback 2', type: 'pedal', subcategory: 'Delay', color: '#00BCD4', knobs: [{ name: 'Delay', value: 50 }, { name: 'Feedback', value: 40 }, { name: 'Mix', value: 45 }] },
  // Reverb
  { brand: 'Electro-Harmonix', name: 'Holy Grail', type: 'pedal', subcategory: 'Reverb', color: '#26A69A', knobs: [{ name: 'Decay', value: 60 }, { name: 'Tone', value: 55 }, { name: 'Mix', value: 40 }] },
  { brand: 'BOSS', name: 'RV-6 Reverb', type: 'pedal', subcategory: 'Reverb', color: '#66BB6A', knobs: [{ name: 'Decay', value: 55 }, { name: 'Tone', value: 60 }, { name: 'Mix', value: 45 }] },
  { brand: 'Strymon', name: 'BigSky', type: 'pedal', subcategory: 'Reverb', color: '#4FC3F7', knobs: [{ name: 'Decay', value: 65 }, { name: 'Pre-Delay', value: 30 }, { name: 'Mix', value: 50 }] },
  { brand: 'Strymon', name: 'Flint', type: 'pedal', subcategory: 'Reverb', color: '#B3E5FC', knobs: [{ name: 'Decay', value: 58 }, { name: 'Color', value: 55 }, { name: 'Mix', value: 42 }] },
  { brand: 'Walrus Audio', name: 'Slotva', type: 'pedal', subcategory: 'Reverb', color: '#CE93D8', knobs: [{ name: 'Decay', value: 70 }, { name: 'Filter', value: 55 }, { name: 'Mix', value: 48 }] },
  { brand: 'Old Blood Noise', name: 'Dark Star', type: 'pedal', subcategory: 'Reverb', color: '#1A237E', knobs: [{ name: 'Decay', value: 75 }, { name: 'Voice', value: 50 }, { name: 'Mix', value: 55 }] },
  { brand: 'TC Electronic', name: 'Hall of Fame 2', type: 'pedal', subcategory: 'Reverb', color: '#4DD0E1', knobs: [{ name: 'Decay', value: 60 }, { name: 'Tone', value: 55 }, { name: 'Mix', value: 45 }] },
  // Modulation
  { brand: 'BOSS', name: 'CE-2W Chorus', type: 'pedal', subcategory: 'Modulation', color: '#EC407A', knobs: [{ name: 'Rate', value: 50 }, { name: 'Depth', value: 45 }] },
  { brand: 'Electro-Harmonix', name: 'Small Clone', type: 'pedal', subcategory: 'Modulation', color: '#7E57C2', knobs: [{ name: 'Rate', value: 48 }, { name: 'Depth', value: 55 }] },
  { brand: 'MXR', name: 'Phase 90', type: 'pedal', subcategory: 'Modulation', color: '#FF7043', knobs: [{ name: 'Speed', value: 50 }] },
  { brand: 'MXR', name: 'Phase 45', type: 'pedal', subcategory: 'Modulation', color: '#FF8A65', knobs: [{ name: 'Speed', value: 48 }] },
  { brand: 'Shin-ei', name: 'Uni-Vibe', type: 'pedal', subcategory: 'Modulation', color: '#8E24AA', knobs: [{ name: 'Speed', value: 45 }, { name: 'Depth', value: 60 }] },
  { brand: 'Electro-Harmonix', name: 'Electric Mistress', type: 'pedal', subcategory: 'Modulation', color: '#F48FB1', knobs: [{ name: 'Rate', value: 40 }, { name: 'Color', value: 55 }, { name: 'Range', value: 50 }] },
  { brand: 'BOSS', name: 'TR-2 Tremolo', type: 'pedal', subcategory: 'Modulation', color: '#AED581', knobs: [{ name: 'Rate', value: 55 }, { name: 'Depth', value: 65 }, { name: 'Wave', value: 50 }] },
  { brand: 'Strymon', name: 'Mobius', type: 'pedal', subcategory: 'Modulation', color: '#00ACC1', knobs: [{ name: 'Speed', value: 50 }, { name: 'Depth', value: 55 }, { name: 'Mix', value: 50 }] },
  // Compressor
  { brand: 'MXR', name: 'Dyna Comp', type: 'pedal', subcategory: 'Compressor', color: '#42A5F5', knobs: [{ name: 'Sustain', value: 65 }, { name: 'Attack', value: 40 }, { name: 'Level', value: 55 }] },
  { brand: 'Keeley', name: 'Compressor Plus', type: 'pedal', subcategory: 'Compressor', color: '#B0BEC5', knobs: [{ name: 'Sustain', value: 60 }, { name: 'Level', value: 58 }, { name: 'Tone', value: 52 }] },
  { brand: 'Origin Effects', name: 'Cali76', type: 'pedal', subcategory: 'Compressor', color: '#78909C', knobs: [{ name: 'Ratio', value: 55 }, { name: 'Attack', value: 45 }, { name: 'Release', value: 50 }] },
  { brand: 'BOSS', name: 'CS-3 Compressor', type: 'pedal', subcategory: 'Compressor', color: '#64B5F6', knobs: [{ name: 'Level', value: 60 }, { name: 'Tone', value: 50 }, { name: 'Attack', value: 45 }, { name: 'Sustain', value: 55 }] },
  // EQ / Utility
  { brand: 'BOSS', name: 'GE-7 Graphic EQ', type: 'pedal', subcategory: 'EQ / Utility', color: '#FFEE58', knobs: [{ name: 'Low', value: 55 }, { name: 'Mid', value: 50 }, { name: 'High', value: 52 }] },
  { brand: 'BOSS', name: 'TU-3 Tuner', type: 'pedal', subcategory: 'EQ / Utility', color: '#90A4AE', knobs: [] },
  { brand: 'TC Electronic', name: 'PolyTune 3', type: 'pedal', subcategory: 'EQ / Utility', color: '#E0E0E0', knobs: [] },
  { brand: 'BOSS', name: 'NS-2 Noise Suppressor', type: 'pedal', subcategory: 'EQ / Utility', color: '#607D8B', knobs: [{ name: 'Threshold', value: 40 }, { name: 'Decay', value: 30 }] },
  { brand: 'Ernie Ball', name: 'VP Jr Volume', type: 'pedal', subcategory: 'EQ / Utility', color: '#BDBDBD', knobs: [{ name: 'Volume', value: 75 }] },
  // Wah / Filter
  { brand: 'Dunlop', name: 'Cry Baby GCB95', type: 'pedal', subcategory: 'Wah / Filter', color: '#FBC02D', knobs: [{ name: 'Range', value: 50 }] },
  { brand: 'Dunlop', name: 'Cry Baby 535Q', type: 'pedal', subcategory: 'Wah / Filter', color: '#F9A825', knobs: [{ name: 'Range', value: 55 }, { name: 'Q', value: 50 }, { name: 'Volume', value: 60 }] },
  { brand: 'Electro-Harmonix', name: 'Q-Tron', type: 'pedal', subcategory: 'Wah / Filter', color: '#FF6F00', knobs: [{ name: 'Sensitivity', value: 60 }, { name: 'Range', value: 55 }, { name: 'Blend', value: 50 }] },
  // Octave / Pitch
  { brand: 'Electro-Harmonix', name: 'POG2', type: 'pedal', subcategory: 'Octave / Pitch', color: '#EF5350', knobs: [{ name: 'Dry', value: 50 }, { name: 'Sub', value: 60 }, { name: 'Octave', value: 55 }] },
  { brand: 'DigiTech', name: 'Whammy 5', type: 'pedal', subcategory: 'Octave / Pitch', color: '#D32F2F', knobs: [{ name: 'Pitch', value: 50 }] },
  { brand: 'Electro-Harmonix', name: 'Pitch Fork', type: 'pedal', subcategory: 'Octave / Pitch', color: '#C62828', knobs: [{ name: 'Shift', value: 50 }, { name: 'Blend', value: 55 }] },
  { brand: 'BOSS', name: 'OC-5 Octave', type: 'pedal', subcategory: 'Octave / Pitch', color: '#EF9A9A', knobs: [{ name: 'Octave 1', value: 60 }, { name: 'Octave 2', value: 40 }] },
  // Looper
  { brand: 'BOSS', name: 'RC-1 Loop Station', type: 'pedal', subcategory: 'Looper', color: '#F57C00', knobs: [{ name: 'Level', value: 80 }] },
  { brand: 'BOSS', name: 'RC-5 Loop Station', type: 'pedal', subcategory: 'Looper', color: '#E65100', knobs: [{ name: 'Level', value: 75 }] },
  { brand: 'TC Electronic', name: 'Ditto Looper', type: 'pedal', subcategory: 'Looper', color: '#E64A19', knobs: [{ name: 'Level', value: 75 }] },
];

// ─── Amps ────────────────────────────────────────────────
export const AMP_PRESETS: PedalPreset[] = [
  // Clean
  { brand: 'Fender', name: 'Twin Reverb \'65', type: 'amp', subcategory: 'Clean', color: '#78909C', knobs: [{ name: 'Gain', value: 40 }, { name: 'Treble', value: 65 }, { name: 'Bass', value: 55 }, { name: 'Volume', value: 75 }] },
  { brand: 'Fender', name: 'Deluxe Reverb \'65', type: 'amp', subcategory: 'Clean', color: '#B0BEC5', knobs: [{ name: 'Gain', value: 38 }, { name: 'Treble', value: 60 }, { name: 'Bass', value: 52 }, { name: 'Volume', value: 70 }] },
  { brand: 'Fender', name: 'Princeton Reverb', type: 'amp', subcategory: 'Clean', color: '#CFD8DC', knobs: [{ name: 'Gain', value: 35 }, { name: 'Treble', value: 58 }, { name: 'Bass', value: 50 }, { name: 'Volume', value: 68 }] },
  { brand: 'Roland', name: 'JC-120 Jazz Chorus', type: 'amp', subcategory: 'Clean', color: '#42A5F5', knobs: [{ name: 'Treble', value: 55 }, { name: 'Mid', value: 50 }, { name: 'Bass', value: 50 }, { name: 'Volume', value: 72 }] },
  // Crunch
  { brand: 'VOX', name: 'AC30', type: 'amp', subcategory: 'Crunch', color: '#8D6E63', knobs: [{ name: 'Gain', value: 55 }, { name: 'Treble', value: 60 }, { name: 'Bass', value: 50 }, { name: 'Volume', value: 70 }] },
  { brand: 'VOX', name: 'AC15', type: 'amp', subcategory: 'Crunch', color: '#A1887F', knobs: [{ name: 'Gain', value: 50 }, { name: 'Treble', value: 58 }, { name: 'Bass', value: 52 }, { name: 'Volume', value: 68 }] },
  { brand: 'Fender', name: 'Bassman \'59', type: 'amp', subcategory: 'Crunch', color: '#BCAAA4', knobs: [{ name: 'Gain', value: 52 }, { name: 'Treble', value: 55 }, { name: 'Bass', value: 60 }, { name: 'Volume', value: 65 }] },
  { brand: 'Matchless', name: 'DC-30', type: 'amp', subcategory: 'Crunch', color: '#D7CCC8', knobs: [{ name: 'Gain', value: 48 }, { name: 'Treble', value: 58 }, { name: 'Bass', value: 55 }, { name: 'Volume', value: 67 }] },
  { brand: 'Morgan', name: 'AC20 Deluxe', type: 'amp', subcategory: 'Crunch', color: '#EFEBE9', knobs: [{ name: 'Gain', value: 50 }, { name: 'Treble', value: 56 }, { name: 'Bass', value: 52 }, { name: 'Volume', value: 66 }] },
  // High Gain
  { brand: 'Marshall', name: 'JCM800 2203', type: 'amp', subcategory: 'High Gain', color: '#FFD54F', knobs: [{ name: 'Gain', value: 70 }, { name: 'Treble', value: 55 }, { name: 'Bass', value: 50 }, { name: 'Volume', value: 65 }] },
  { brand: 'Marshall', name: '1959 Plexi', type: 'amp', subcategory: 'High Gain', color: '#FFC107', knobs: [{ name: 'Gain', value: 65 }, { name: 'Treble', value: 60 }, { name: 'Bass', value: 48 }, { name: 'Volume', value: 62 }] },
  { brand: 'Marshall', name: 'JVM410H', type: 'amp', subcategory: 'High Gain', color: '#FFB300', knobs: [{ name: 'Gain', value: 72 }, { name: 'Treble', value: 58 }, { name: 'Bass', value: 52 }, { name: 'Volume', value: 60 }] },
  { brand: 'Mesa/Boogie', name: 'Dual Rectifier', type: 'amp', subcategory: 'High Gain', color: '#E53935', knobs: [{ name: 'Gain', value: 78 }, { name: 'Treble', value: 58 }, { name: 'Bass', value: 55 }, { name: 'Volume', value: 60 }] },
  { brand: 'Mesa/Boogie', name: 'Mark V', type: 'amp', subcategory: 'High Gain', color: '#C62828', knobs: [{ name: 'Gain', value: 75 }, { name: 'Treble', value: 60 }, { name: 'Bass', value: 50 }, { name: 'Volume', value: 58 }] },
  { brand: 'EVH', name: '5150III', type: 'amp', subcategory: 'High Gain', color: '#212121', knobs: [{ name: 'Gain', value: 80 }, { name: 'Treble', value: 55 }, { name: 'Bass', value: 52 }, { name: 'Volume', value: 58 }] },
  { brand: 'Soldano', name: 'SLO-100', type: 'amp', subcategory: 'High Gain', color: '#6D4C41', knobs: [{ name: 'Gain', value: 75 }, { name: 'Treble', value: 57 }, { name: 'Bass', value: 50 }, { name: 'Volume', value: 60 }] },
  { brand: 'Peavey', name: '6505+', type: 'amp', subcategory: 'High Gain', color: '#424242', knobs: [{ name: 'Gain', value: 82 }, { name: 'Treble', value: 52 }, { name: 'Bass', value: 55 }, { name: 'Volume', value: 55 }] },
  { brand: 'Bogner', name: 'Ecstasy', type: 'amp', subcategory: 'High Gain', color: '#4E342E', knobs: [{ name: 'Gain', value: 74 }, { name: 'Treble', value: 56 }, { name: 'Bass', value: 52 }, { name: 'Volume', value: 62 }] },
  { brand: 'Diezel', name: 'VH4', type: 'amp', subcategory: 'High Gain', color: '#37474F', knobs: [{ name: 'Gain', value: 76 }, { name: 'Treble', value: 55 }, { name: 'Mid', value: 50 }, { name: 'Bass', value: 52 }, { name: 'Volume', value: 58 }] },
  // Bass Amp
  { brand: 'Ampeg', name: 'SVT-CL', type: 'amp', subcategory: 'Bass', color: '#546E7A', knobs: [{ name: 'Gain', value: 55 }, { name: 'Treble', value: 50 }, { name: 'Bass', value: 65 }, { name: 'Volume', value: 70 }] },
  { brand: 'Ampeg', name: 'B-15 Portaflex', type: 'amp', subcategory: 'Bass', color: '#455A64', knobs: [{ name: 'Gain', value: 45 }, { name: 'Treble', value: 48 }, { name: 'Bass', value: 60 }, { name: 'Volume', value: 68 }] },
  { brand: 'Darkglass', name: 'Microtubes 900', type: 'amp', subcategory: 'Bass', color: '#263238', knobs: [{ name: 'Drive', value: 60 }, { name: 'Blend', value: 50 }, { name: 'Level', value: 65 }] },
];

// ─── Cabs ────────────────────────────────────────────────
export const CAB_PRESETS: PedalPreset[] = [
  // 4x12
  { brand: 'Marshall', name: '1960A 4x12', type: 'cab', subcategory: '4x12', color: '#5D4037', knobs: [] },
  { brand: 'Marshall', name: '1960B 4x12', type: 'cab', subcategory: '4x12', color: '#4E342E', knobs: [] },
  { brand: 'Mesa/Boogie', name: 'Rectifier 4x12', type: 'cab', subcategory: '4x12', color: '#3E2723', knobs: [] },
  { brand: 'Orange', name: 'PPC412 4x12', type: 'cab', subcategory: '4x12', color: '#E65100', knobs: [] },
  { brand: 'EVH', name: '5150III 4x12', type: 'cab', subcategory: '4x12', color: '#212121', knobs: [] },
  // 2x12
  { brand: 'VOX', name: 'V212C 2x12', type: 'cab', subcategory: '2x12', color: '#6D4C41', knobs: [] },
  { brand: 'Fender', name: 'Hot Rod 2x12', type: 'cab', subcategory: '2x12', color: '#795548', knobs: [] },
  { brand: 'Mesa/Boogie', name: 'Lonestar 2x12', type: 'cab', subcategory: '2x12', color: '#8D6E63', knobs: [] },
  { brand: 'Orange', name: 'PPC212 2x12', type: 'cab', subcategory: '2x12', color: '#BF360C', knobs: [] },
  // 1x12
  { brand: 'Fender', name: 'Princeton 1x12', type: 'cab', subcategory: '1x12', color: '#A1887F', knobs: [] },
  { brand: 'Matchless', name: 'ESD 1x12', type: 'cab', subcategory: '1x12', color: '#BCAAA4', knobs: [] },
  { brand: 'VOX', name: 'AC15 1x12', type: 'cab', subcategory: '1x12', color: '#D7CCC8', knobs: [] },
  // Bass Cab
  { brand: 'Ampeg', name: 'SVT-810E 8x10', type: 'cab', subcategory: 'Bass', color: '#37474F', knobs: [] },
  { brand: 'Ampeg', name: 'SVT-410HLF 4x10', type: 'cab', subcategory: 'Bass', color: '#455A64', knobs: [] },
  { brand: 'Markbass', name: 'Standard 104HF 4x10', type: 'cab', subcategory: 'Bass', color: '#546E7A', knobs: [] },
];
